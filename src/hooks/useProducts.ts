import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface Product {
  id: string;
  campaign_id: string | null;
  name: string;
  detail: string;
  price: number;
  stock: number;
  barcode: string;
  image_url: string;
  status: 'disponible' | 'pendiente_pago' | 'vendido';
  buyer_name?: string;
  buyer_address?: string;
  created_at: string;
  // Computed fields
  total_paid?: number;
  balance?: number;
}

export function useProducts(campaignId?: string, isInventory: boolean = false) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    
    try {
      let query = supabase
        .from('products')
        .select('*, payments(amount)')
        .order('created_at', { ascending: false });

      if (isInventory) {
        // Fetch standalone products OR products of the specific campaignId (if any active)
        if (campaignId) {
          query = query.or(`campaign_id.is.null,campaign_id.eq.${campaignId}`);
        } else {
          query = query.is('campaign_id', null);
        }
      } else {
        // Standard campaign view
        if (!campaignId) {
          setProducts([]);
          setLoading(false);
          return;
        }
        query = query.eq('campaign_id', campaignId);
      }

      const { data: productsData, error: pError } = await query;

      if (pError) throw pError;

      const processed = productsData.map((p: any) => {
        const totalPaid = p.payments?.reduce((acc: number, cur: any) => acc + Number(cur.amount), 0) || 0;
        return {
          ...p,
          total_paid: totalPaid,
          balance: Number(p.price) - totalPaid
        };
      });
      setProducts(processed);
    } catch (err: any) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [campaignId, isInventory]);

  const addProduct = async (product: Partial<Product>, imageFile?: File) => {
    let image_url = product.image_url;

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `product_images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('productos')
        .upload(filePath, imageFile);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('productos')
        .getPublicUrl(filePath);
      
      image_url = publicUrl;
    }

    // Determine campaign_id: if it's Inventory, use null. If it's a campaign, use the provided id.
    const productToInsert = { 
      ...product, 
      image_url, 
      campaign_id: isInventory ? null : campaignId 
    };

    const { error } = await supabase
      .from('products')
      .insert([productToInsert]);

    if (error) throw error;
    fetchProducts();
  };

  const updateProduct = async (id: string, updates: Partial<Product>, imageFile?: File) => {
    let image_url = updates.image_url;

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `product_images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('productos')
        .upload(filePath, imageFile);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('productos')
        .getPublicUrl(filePath);
      
      image_url = publicUrl;
    }

    const { error } = await supabase
      .from('products')
      .update({ ...updates, image_url })
      .eq('id', id);

    if (error) throw error;
    fetchProducts();
  };

  const deleteProduct = async (id: string, imageUrl?: string) => {
    if (imageUrl) {
      const path = imageUrl.split('productos/').pop();
      if (path) await supabase.storage.from('productos').remove([path]);
    }

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
    fetchProducts();
  };

  const addPayment = async (productId: string, amount: number, notes?: string) => {
    const { error } = await supabase
      .from('payments')
      .insert([{ product_id: productId, amount, notes }]);

    if (error) throw error;
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, addProduct, updateProduct, deleteProduct, addPayment, fetchProducts };
}
