import React, { useState, useEffect } from "react";
import { FaPlus, FaTrash, FaSpinner, FaImage } from "react-icons/fa";
import api from "../../api/Oxios";
import toast from "react-hot-toast";
import { useAuth } from "../Context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

const UpdateItem = () => {
    const token = localStorage.getItem("userToken");

    const location = useLocation();
    const navigate = useNavigate();

    const { productId } = location.state || {};
    console.log("DEBUG: Editing productId =", productId);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [categories, setCategories] = useState([]);
    const [selectedFiles, setSelectedFiles] = useState([]);

    const handleBack = () => {
        setSelectedCategory(null);
        navigate(-1);
    };
    // Main product state (will be filled from API)
    const [product, setProduct] = useState({
        name: "",
        categoryId: "",
        description: "",
        variants: [],
        imageUrls: [], // existing S3 URLs from backend
    });

    // Split description into sections for editing
    const [descParts, setDescParts] = useState({
        mainDescription: "",
        productFeatures: "",
        productSpecifications: "",
        productDetails: "",
        returnPolicy: "",
    });

    // 1. Fetch categories + product data
    useEffect(() => {
        if (!productId) return;

        const fetchData = async () => {
            try {
                const catRes = await api.get("/api/public/catalog/get-all-categories");
                setCategories(catRes.data.responseBody || []);

                const res = await api.get(
                    `/api/public/catalog/products/${productId}`
                );

                console.log("PRODUCT DATA =", res.data.responseBody);

                const data = res.data.responseBody;

                // 🔥 DEFAULT VALUES SET HERE
                setProduct({
                    name: data.name || "",
                    categoryId: data.categoryId || "",
                    variants: data.variants || [],
                    imageUrls: data.imageUrls || [],
                });

                // description empty hai to safe


                setProduct({
                    name: data.name || "",
                    categoryId: data.categoryId || "",
                    variants: data.variants || [],
                    imageUrls: data.imageUrls || [],
                });

                // 🔥 YAHI MAIN FIX HAI
                setDescParts(extractDescriptionParts(data.description));


            } catch (err) {
                console.error("FETCH ERROR =", err);
                toast.error("Failed to load product");
            } finally {
                setFetching(false);
            }
        };

        fetchData();
    }, [productId]);


    // Helper: split combined description string into parts
    const extractDescriptionParts = (text) => {
        const defaultParts = {
            mainDescription: "",
            productFeatures: "",
            productSpecifications: "",
            productDetails: "",
            returnPolicy: "",
        };

        if (!text) return defaultParts;

        const sections = {
            "PRODUCT DESCRIPTION:": "mainDescription",
            "PRODUCT FEATURES:": "productFeatures",
            "PRODUCT SPECIFICATIONS:": "productSpecifications",
            "PRODUCT DETAILS:": "productDetails",
            "RETURN/REPLACEMENT:": "returnPolicy",
        };

        let currentKey = null;
        const lines = text.split("\n");
        const result = { ...defaultParts };

        for (const line of lines) {
            const trimmed = line.trim();
            if (sections[trimmed]) {
                currentKey = sections[trimmed];
                continue;
            }
            if (currentKey && trimmed) {
                result[currentKey] += (result[currentKey] ? "\n" : "") + trimmed;
            }
        }

        return result;
    };

    // Re-combine description parts when submitting
    const getCombinedDescription = () => {
        return `
                PRODUCT DESCRIPTION:
                ${descParts.mainDescription.trim()}
                PRODUCT FEATURES:
                ${descParts.productFeatures.trim()}
                PRODUCT SPECIFICATIONS:
                ${descParts.productSpecifications.trim()}
                PRODUCT DETAILS:
                ${descParts.productDetails.trim()}
                RETURN/REPLACEMENT:
                ${descParts.returnPolicy.trim()}
                `.trim();
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        const newPreviews = files.map((file) => ({
            file,
            previewUrl: URL.createObjectURL(file),
        }));
        setSelectedFiles((prev) => [...prev, ...newPreviews]);
    };

    const removeSelectedImage = (index) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const removeExistingImage = (index) => {
        setProduct((prev) => ({
            ...prev,
            imageUrls: prev.imageUrls.filter((_, i) => i !== index),
        }));
    };

    const convertToBase64 = (file) =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.split(",")[1]);
            reader.onerror = reject;
        });

    // Variant handlers
    const addVariant = () => {
        setProduct({
            ...product,
            variants: [
                ...product.variants,
                { sizeAttribute: "", mrp: "", sellingPrice: "", quantityInStock: "" },
            ],
        });
    };

    const removeVariant = (index) => {
        setProduct({
            ...product,
            variants: product.variants.filter((_, i) => i !== index),
        });
    };

    const updateVariant = (index, field, value) => {
        const variants = [...product.variants];
        variants[index] = { ...variants[index], [field]: value };
        setProduct({ ...product, variants });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!product.categoryId) return toast.error("Please select a category");

        setLoading(true);

        try {
            let newImageUrls = [];

            // Upload new images if any
            if (selectedFiles.length > 0) {
                const base64Array = await Promise.all(
                    selectedFiles.map((item) => convertToBase64(item.file))
                );

                const uploadRes = await api.post(
                    "/api/customer/upload-base64-images-on-s3-bucket",
                    base64Array,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                newImageUrls = uploadRes.data.responseBody || [];
            }

            // Final payload
            const finalPayload = {
                name: product.name.trim(),
                description: getCombinedDescription(),
                categoryId: parseInt(product.categoryId),
                variants: product.variants.map((v) => ({
                    ...(v.variantId && { variantId: v.variantId }), // important! keep id for existing variants
                    sizeAttribute: v.sizeAttribute.trim(),
                    mrp: parseFloat(v.mrp) || 0,
                    sellingPrice: parseFloat(v.sellingPrice) || 0,
                    quantityInStock: parseInt(v.quantityInStock) || 0,
                })),
                imageUrls: [...product.imageUrls, ...newImageUrls], // keep old + add new
            };

            const updateRes = await api.put(
                `/api/admin/update-product/${productId}`,
                finalPayload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            console.log("UPDATE RESPONSE =", updateRes.data);

            if (updateRes.data.status === 202) {
                toast.success("Product updated successfully!");
                navigate(-1);
            }

        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to update product");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <FaSpinner className="animate-spin text-5xl text-amber-600" />
            </div>
        );
    }




    return (
        <div className="min-h-screen bg-gray-50 p-6 flex justify-center mb-20">

            <form onSubmit={handleSubmit}
                className="w-full max-w-4xl bg-white rounded-2xl shadow-lg border p-8 space-y-8"
            >
                <h1 className="text-2xl font-bold text-gray-800">Update Product</h1>

                {/* BASIC INFO */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs font-bold text-gray-800 uppercase ml-1">
                            Product Name
                        </label>
                        <input
                            className="inputItem"
                            placeholder="e.g. Organic Moong Dal"
                            value={product.name}
                            onChange={(e) => setProduct({ ...product, name: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-xs font-bold text-gray-800 uppercase ml-1">
                            Category
                        </label>
                        <select
                            className="inputItem cursor-pointer"
                            value={product.categoryId}
                            onChange={(e) =>
                                setProduct({ ...product, categoryId: e.target.value })
                            }
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((cat) => (
                                <option key={cat.categoryId} value={cat.categoryId}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* DESCRIPTION SECTIONS */}
                <div className="space-y-4">
                    <h2 className="font-semibold text-gray-700 border-b pb-2">
                        Product Information Details
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="text-xs font-bold text-gray-800 uppercase ml-1">
                                Product Description
                            </label>
                            <textarea
                                name="mainDescription"
                                className="inputItem h-20"
                                value={descParts.mainDescription}
                                onChange={(e) =>
                                    setDescParts({ ...descParts, mainDescription: e.target.value })
                                }
                                required
                            />
                        </div>

                        {[
                            { label: "Product Features", name: "productFeatures" },
                            { label: "Product Specifications", name: "productSpecifications" },
                            { label: "Product Details (Dimensions)", name: "productDetails" },
                            { label: "Return / Replacement Policy", name: "returnPolicy" },
                        ].map((field) => (
                            <div key={field.name}>
                                <label className="text-xs font-bold text-gray-800 uppercase ml-1">
                                    {field.label}
                                </label>
                                <textarea
                                    name={field.name}
                                    className="inputItem h-24"
                                    value={descParts[field.name]}
                                    onChange={(e) =>
                                        setDescParts({
                                            ...descParts,
                                            [field.name]: e.target.value,
                                        })
                                    }
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* VARIANTS */}
                <div>
                    <h2 className="font-semibold mb-3 text-gray-700 border-b pb-2">
                        Product Variants
                    </h2>

                    {product.variants.map((v, i) => (
                        <div
                            key={v.variantId || `variant-${i}`}
                            className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4 items-end bg-gray-50 p-3 rounded-xl border border-gray-100"
                        >
                            <div className="col-span-2 md:col-span-1">
                                <label className="text-[10px] uppercase font-bold text-gray-800">
                                    Size
                                </label>
                                <input
                                    className="inputItem bg-white"
                                    placeholder="1kg / 500ml"
                                    value={v.sizeAttribute || ""}
                                    onChange={(e) => updateVariant(i, "sizeAttribute", e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="text-[10px] uppercase font-bold text-gray-800">
                                    MRP
                                </label>
                                <input
                                    className="inputItem bg-white"
                                    type="number"
                                    value={v.mrp || ""}
                                    onChange={(e) => updateVariant(i, "mrp", e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="text-[10px] uppercase font-bold text-gray-800">
                                    Sale Price
                                </label>
                                <input
                                    className="inputItem bg-white"
                                    type="number"
                                    value={v.sellingPrice || ""}
                                    onChange={(e) => updateVariant(i, "sellingPrice", e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="text-[10px] uppercase font-bold text-gray-800">
                                    Stock
                                </label>
                                <input
                                    className="inputItem bg-white"
                                    type="number"
                                    value={v.quantityInStock || ""}
                                    onChange={(e) =>
                                        updateVariant(i, "quantityInStock", e.target.value)
                                    }
                                />
                            </div>

                            <button
                                type="button"
                                onClick={() => removeVariant(i)}
                                className="btn-danger h-[42px] w-full"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addVariant}
                        className="btn-outline"
                    >
                        <FaPlus /> Add Variant
                    </button>
                </div>

                {/* IMAGES */}
                <div>
                    <h2 className="font-semibold mb-3 text-gray-700 border-b pb-2">
                        Product Images
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {/* Existing images from backend */}
                        {product.imageUrls.map((url, index) => (
                            <div key={`existing-${index}`}
                                className="relative group aspect-square border rounded-lg overflow-hidden shadow-sm"
                            >
                                <img src={url}
                                    alt="product"
                                    className="w-full h-full object-cover"
                                />
                                <button type="button"
                                    onClick={() => removeExistingImage(index)}
                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        ))}

                        {/* Newly selected images (previews) */}
                        {selectedFiles.map((item, index) => (
                            <div key={`new-${index}`}
                                className="relative group aspect-square border rounded-lg overflow-hidden shadow-sm"
                            >
                                <img src={item.previewUrl}
                                    alt="preview"
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeSelectedImage(index)}
                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        ))}

                        {/* Add more */}
                        <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-amber-50 hover:border-amber-400 transition-all">
                            <FaImage className="text-gray-800 text-2xl" />
                            <span className="text-[10px] font-bold text-gray-500 mt-2 uppercase">
                                Add Photos
                            </span>
                            <input type="file" multiple className="hidden"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                        </label>
                    </div>
                </div>

                <div className="flex justify-between ">
                    {/* SUBMIT */}
                    <button type="submit" disabled={loading}
                        className="w-1/2 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2 transition-all disabled:bg-gray-400 shadow-lg shadow-amber-200"
                    >
                        {loading ? (
                            <>
                                <FaSpinner className="animate-spin" /> Updating...
                            </>
                        ) : (
                            "Update Product"
                        )}
                    </button>


                    <button onClick={handleBack} className=" bg-red-500 flex cursor-pointer w-1/3  text-white py-4 rounded-xl  font-bold flex justify-center items-center" >
                        Go Back  </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateItem;