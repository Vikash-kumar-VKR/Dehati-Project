import React, { useState, useEffect, useContext } from 'react';
import { FaPlus, FaTrash, FaSpinner, FaInbox } from 'react-icons/fa';
import { useAuth } from '../Context/AuthContext';
import api from '../../api/Oxios';
import toast from 'react-hot-toast';
import { MyContext } from '../Context/Context';
import { MdOutlineEdit } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { token } = useAuth();

  // Form States
  const [previewImage, setPreviewImage] = useState(null);
  const [imageBase64, setImageBase64] = useState("");
  const [editingId, setEditingId] = useState(null); // Track if editing
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: ''
  });

  // 1. Fetch Categories
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get('api/public/catalog/get-all-categories');
      setCategories(res.data.responseBody || []);
    } catch (err) {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 2. Handle Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File size should be less than 2MB");
        return;
      }
      setPreviewImage(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result.split(',')[1]);
      };
      reader.readAsDataURL(file);
    }
  };

  // 3. Reset Form
  const resetForm = () => {
    setNewCategory({ name: '', description: '' });
    setImageBase64("");
    setPreviewImage(null);
    setEditingId(null);
  };

  // 4. Fill form for Update
  const handleUpdateClick = (category) => {
    setEditingId(category.categoryId);
    setNewCategory({
      name: category.name,
      description: category.description || ""
    });
    setPreviewImage(category.categoryPhotoPath);
    setImageBase64(""); // Reset base64 since we haven't picked a NEW file yet
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 5. Main Submit Handler (Handles both Create & Update)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      let finalImageUrl = previewImage; // Default to existing path

      // Step A: Upload to S3 only if a NEW image was selected
      if (imageBase64) {
        const uploadRes = await api.post('api/customer/upload-base64-images-on-s3-bucket',
          [imageBase64],
          { headers: { Authorization: `Bearer ${token}` } }
        );
        finalImageUrl = uploadRes.data.responseBody[0];
      }

      const categoryData = {
        name: newCategory.name,
        description: newCategory.description,
        categoryPhotoPath: finalImageUrl || "string"
      };

      if (editingId) {
        // CALL UPDATE API (PUT)
        await api.put(`api/admin/update-categories/${editingId}`, categoryData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Category updated successfully");
      } else {
        // CALL CREATE API (POST)
        await api.post('api/admin/create-category', categoryData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Category created successfully");
      }

      resetForm();
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setUploading(false);
    }
  };

  // 6. Delete Category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`api/admin/delete-categoryById/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCategories(prev => prev.filter(cat => cat.categoryId !== id));
      toast.success("Deleted successfully");
    } catch (err) {
      toast.error("Delete failed");
    }
  };
  const { selectedCategory, setSelectedCategory } = useContext(MyContext);
  const navigate = useNavigate();
    const handleBack = () => {
    setSelectedCategory(null);
    navigate(-1);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen mb-20">
      <button onClick={handleBack} className="mb-6 flex cursor-pointer items-center gap-2 text-amber-700 font-semibold hover:underline"
      >
        ← Back to Home
      </button>
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Category Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORM SECTION */}
        <div className="bg-white p-6 rounded-xl shadow-md border h-fit sticky top-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2 text-amber-700">
            {editingId ? <MdOutlineEdit /> : <FaPlus />}
            {editingId ? "Update Category" : "Add New Category"}
          </h2>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-600">Category Name</label>
              <input
                className="w-full mt-1 p-2 border rounded outline-none focus:ring-2 focus:ring-amber-500"
                required
                value={newCategory.name}
                onChange={e => setNewCategory({ ...newCategory, name: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600">Description</label>
              <textarea
                className="w-full mt-1 p-2 border rounded h-24 outline-none focus:ring-2 focus:ring-amber-500"
                value={newCategory.description}
                onChange={e => setNewCategory({ ...newCategory, description: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-600">Category Image</label>
              <input type="file" onChange={handleImageChange} className="text-sm w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"                 accept="image/*" />
              {previewImage && (
                <div className="relative w-24 h-24 mt-2">
                  <img src={previewImage} className="w-full h-full object-cover rounded border" alt="preview" />
                  <button type="button" onClick={() => { setPreviewImage(null); setImageBase64(""); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 text-xs">✕</button>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                disabled={uploading}
                className="flex-1 bg-amber-600 text-white py-2 rounded-lg font-bold disabled:bg-gray-400"
              >
                {uploading ? <FaSpinner className="animate-spin mx-auto" /> : editingId ? "Update Category" : "Create Category"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="px-4 bg-gray-200 rounded-lg">Cancel</button>
              )}
            </div>
          </form>
        </div>

        {/* TABLE SECTION */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-4">Image</th>
                <th className="p-4">Name</th>
                <th className="p-4 text-center">Edit</th>
                <th className="p-4 text-center">Delete</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(cat => (
                <tr key={cat.categoryId} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <img src={cat.categoryPhotoPath} className="w-12 h-12 rounded object-cover" alt="" />
                  </td>
                  <td className="p-4 font-bold">{cat.name}</td>
                  <td className="p-4 text-center">
                    <button onClick={() => handleUpdateClick(cat)} className="text-blue-500 hover:bg-blue-50 p-2 rounded-full">
                      <MdOutlineEdit size={20} />
                    </button>
                  </td>
                  <td className="p-4 text-center">
                    <button onClick={() => handleDelete(cat.categoryId)} className="text-red-500 hover:bg-red-50 p-2 rounded-full">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Categories;