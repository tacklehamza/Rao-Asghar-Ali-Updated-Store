import { supabase } from '../config/supabase';

export const adminService = {
  /**
   * Check if current user is admin
   * @returns {Promise<boolean>} True if user is admin
   */
  async isAdmin() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return false;

      const { data, error } = await supabase
        .from('admin_users')
        .select('id, role, is_active')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .single();

      if (error) return false;
      return !!data;
    } catch (error) {
      console.error('Error checking admin status:', error);
      return false;
    }
  },

  /**
   * Get admin user details
   * @returns {Promise<Object|null>} Admin user data
   */
  async getAdminDetails() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching admin details:', error);
      return null;
    }
  },

  /**
   * Get all admin users (Super Admin only)
   * @returns {Promise<Array>} Array of admin users
   */
  async getAllAdmins() {
    const { data, error } = await supabase
      .from('admin_users')
      .select(`
        *,
        user:user_id (
          email
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching admins:', error);
      throw error;
    }
    return data;
  },

  /**
   * Create admin user (Super Admin only)
   * @param {string} userId - User UUID
   * @param {string} role - Admin role (super_admin, admin, moderator)
   * @returns {Promise<Object>} Created admin user
   */
  async createAdmin(userId, role = 'admin') {
    const { data, error } = await supabase
      .rpc('create_admin_user', {
        p_user_id: userId,
        p_role: role
      });

    if (error) {
      console.error('Error creating admin:', error);
      throw error;
    }
    return data;
  },

  /**
   * Update admin permissions
   * @param {string} adminId - Admin user ID
   * @param {Object} permissions - Permissions object
   * @returns {Promise<Object>} Updated admin user
   */
  async updatePermissions(adminId, permissions) {
    const { data, error } = await supabase
      .from('admin_users')
      .update({ permissions })
      .eq('id', adminId)
      .select()
      .single();

    if (error) {
      console.error('Error updating permissions:', error);
      throw error;
    }
    return data;
  },

  /**
   * Deactivate admin user
   * @param {string} adminId - Admin user ID
   * @returns {Promise<Object>} Updated admin user
   */
  async deactivateAdmin(adminId) {
    const { data, error } = await supabase
      .from('admin_users')
      .update({ is_active: false })
      .eq('id', adminId)
      .select()
      .single();

    if (error) {
      console.error('Error deactivating admin:', error);
      throw error;
    }
    return data;
  }
};
