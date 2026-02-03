import React, { useState, useEffect, useContext } from "react";
import { FaPlus, FaTrash, FaSpinner, FaImage } from "react-icons/fa";
import api from "../../api/Oxios";
import toast from "react-hot-toast";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../Context/Context";
const AddNewItems = () => {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [fetchingCats, setFetchingCats] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);

  // Separate state for detailed description parts
  const [descParts, setDescParts] = useState({
    mainDescription: "",
    productFeatures: "",
    productSpecifications: "",
    productDetails: "",
    returnPolicy: ""
  });

  const [product, setProduct] = useState({
    name: "",
    categoryId: "",
    variants: [
      {
        sizeAttribute: "",
        mrp: "",
        sellingPrice: "",
        quantityInStock: "",
      },
    ],
    imageUrls: [],
  });

  useEffect(() => {
    const fetchCategories = async () => {
      setFetchingCats(true);
      try {
        const res = await api.get('api/public/catalog/get-all-categories');
        setCategories(res.data.responseBody || []);
      } catch (err) {
        toast.error("Failed to load categories", { className: "big-toast" });
      } finally {
        setFetchingCats(false);
      }
    };
    fetchCategories();
  }, []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map(file => ({
      file: file,
      previewUrl: URL.createObjectURL(file)
    }));
    setSelectedFiles([...selectedFiles, ...newPreviews]);
  };
  const removeSelectedImage = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  const addVariant = () => {
    setProduct({
      ...product,
      variants: [...product.variants, { sizeAttribute: "", mrp: "", sellingPrice: "", quantityInStock: "" }],
    });
  };

  const removeVariant = (index) => {
    setProduct({
      ...product,
      variants: product.variants.filter((_, i) => i !== index),
    });
  };

  // Handler for description parts
  const handleDescChange = (e) => {
    const { name, value } = e.target;
    setDescParts(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product.categoryId) return toast.error("Please select a category", { className: "big-toast" });

    setLoading(true);
    try {
      let finalS3Urls = [];

      // A. Upload Images
      if (selectedFiles.length > 0) {
        const base64Array = await Promise.all(selectedFiles.map(item => convertToBase64(item.file)));
        const uploadRes = await api.post("api/customer/upload-base64-images-on-s3-bucket", base64Array, {
          headers: { Authorization: `Bearer ${token}` }
        });
        finalS3Urls = uploadRes.data.responseBody;
      }

      // B. Merge Description into a single string with labels
      const combinedDescription = `
PRODUCT DESCRIPTION:
${descParts.mainDescription}

PRODUCT FEATURES:
${descParts.productFeatures}

PRODUCT SPECIFICATIONS:
${descParts.productSpecifications}

PRODUCT DETAILS:
${descParts.productDetails}

RETURN/REPLACEMENT: 
${descParts.returnPolicy}
`.trim();
      // C. Create Product Payload
      const finalPayload = {
        ...product,
        description: combinedDescription, // Single string sent to backend
        categoryId: parseInt(product.categoryId),
        imageUrls: finalS3Urls.length > 0 ? finalS3Urls : ["string"],
        variants: product.variants.map(v => ({
          ...v,
          mrp: parseFloat(v.mrp) || 0,
          sellingPrice: parseFloat(v.sellingPrice) || 0,
          quantityInStock: parseInt(v.quantityInStock) || 0
        }))
      };

      await api.post("api/admin/add-product-category-wise", finalPayload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success("Product added successfully", { className: "big-toast" });
      console.log(finalPayload);
      // Reset form
      setProduct({
        name: "", categoryId: "",
        variants: [{ sizeAttribute: "", mrp: "", sellingPrice: "", quantityInStock: "" }],
        imageUrls: [],
      });
      setDescParts({
        mainDescription: "", productFeatures: "", productSpecifications: "", productDetails: "", returnPolicy: ""
      });
      setSelectedFiles([]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add product", { className: "big-toast" });
    } finally {
      setLoading(false);
    }
  };


  const { selectedCategory, setSelectedCategory } = useContext(MyContext);
  const navigate = useNavigate();
  const handleBack = () => {
    setSelectedCategory(null);
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex mb-20 justify-center">



      <form onSubmit={handleSubmit} className="w-full max-w-4xl bg-white rounded-2xl shadow-lg border p-8 space-y-8">
        <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>

        {/* BASIC INFO */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-800 uppercase ml-1">Product Name</label>
            <input className="inputItem" placeholder="e.g. Organic Moong Dal"
              value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-800 uppercase ml-1">Category</label>
            <select className="inputItem cursor-pointer"
              value={product.categoryId}
              onChange={(e) => setProduct({ ...product, categoryId: e.target.value })}
              required
            >
              <option value="">{fetchingCats ? "Loading..." : "Select Category"}</option>
              {categories.map((cat) => (
                <option key={cat.categoryId} value={cat.categoryId}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* DETAILED DESCRIPTION SECTIONS */}
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-700 border-b pb-2">Product Information Details</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-800 uppercase ml-1">Product Description</label>
              <textarea name="mainDescription" className="inputItem h-20" placeholder="General overview of the product..."
                value={descParts.mainDescription} onChange={handleDescChange} required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-800 uppercase ml-1">Product Features</label>
              <textarea name="productFeatures" className="inputItem h-24" placeholder="Versatile, Daily use, etc."
                value={descParts.productFeatures} onChange={handleDescChange}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-800 uppercase ml-1">Product Specifications</label>
              <textarea name="productSpecifications" className="inputItem h-24" placeholder="Shelf Life, Origin, Quantity..."
                value={descParts.productSpecifications} onChange={handleDescChange}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-800 uppercase ml-1">Product Details (Dimensions)</label>
              <textarea name="productDetails" className="inputItem h-24" placeholder="Height, Length, Breadth..."
                value={descParts.productDetails} onChange={handleDescChange}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-800 uppercase ml-1">Return / Replacement Policy</label>
              <textarea name="returnPolicy" className="inputItem h-24" placeholder="Non-returnable, Refunds details..."
                value={descParts.returnPolicy} onChange={handleDescChange}
              />
            </div>
          </div>
        </div>

        {/* VARIANTS */} 
        <div>
          <h2 className="font-semibold mb-3 text-gray-700 border-b pb-2">Product Variants</h2>
          {product.variants.map((v, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4 items-end bg-gray-50 p-3 rounded-xl border border-gray-100">
              <div className="col-span-2 md:col-span-1">
                <label className="text-[10px] uppercase font-bold text-gray-800">Size</label>
                <input className="inputItem bg-white" placeholder="1kg / 500ml"
                  value={v.sizeAttribute}
                  onChange={(e) => {
                    const variants = [...product.variants];
                    variants[i].sizeAttribute = e.target.value;
                    setProduct({ ...product, variants });
                  }}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-800">MRP</label>
                <input className="inputItem bg-white" type="number" placeholder="0" value={v.mrp}
                  onChange={(e) => {
                    const variants = [...product.variants];
                    variants[i].mrp = e.target.value;
                    setProduct({ ...product, variants });
                  }}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-800">Sale Price</label>
                <input className="inputItem bg-white" type="number" placeholder="0" value={v.sellingPrice}
                  onChange={(e) => {
                    const variants = [...product.variants];
                    variants[i].sellingPrice = e.target.value;
                    setProduct({ ...product, variants });
                  }}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-800">Stock</label>
                <input className="inputItem bg-white" type="number" placeholder="0" value={v.quantityInStock}
                  onChange={(e) => {
                    const variants = [...product.variants];
                    variants[i].quantityInStock = e.target.value;
                    setProduct({ ...product, variants });
                  }}
                />
              </div>
              <button type="button" onClick={() => removeVariant(i)} className="btn-danger h-[42px] w-full">
                <FaTrash />
              </button>
            </div>
          ))}
          <button type="button" onClick={addVariant} className="btn-outline">
            <FaPlus /> Add Another Variant
          </button>
        </div>

        {/* IMAGE UPLOAD */}
        <div>
          <h2 className="font-semibold mb-3 text-gray-700 border-b pb-2">Product Images</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {selectedFiles.map((item, index) => (
              <div key={index} className="relative group aspect-square border rounded-lg overflow-hidden shadow-sm">
                <img src={item.previewUrl} alt="preview" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeSelectedImage(index)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaTrash />
                </button>
              </div>
            ))}
            <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-amber-50 hover:border-amber-400 transition-all">
              <FaImage className="text-gray-800 text-2xl" />
              <span className="text-[10px] font-bold text-gray-500 mt-2 uppercase">Add Photos</span>
              <input type="file" multiple className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>
        </div>

        <div className="flex justify-between items-center">
          {/* SUBMIT */}
          <button
            disabled={loading}
            className="w-1/2 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2 transition-all disabled:bg-gray-400 shadow-lg shadow-amber-200"
          >
            {loading ? <FaSpinner className="animate-spin text-xl" /> : "Publish Product to Catalog"}
          </button>




          <button onClick={handleBack} className=" bg-amber-600 flex cursor-pointer  text-white py-4 rounded-xl w-40 font-bold flex justify-center items-center" >
            Go Back  </button>
        </div>
      </form>
    </div>
  );
};

export default AddNewItems;