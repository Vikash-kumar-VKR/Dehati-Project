import toast from "react-hot-toast";

const confirmRemove = (onYes, message = "Are you sure?") => {
  toast(
    (t) => (
      
        <div className=" w-full max-w-lg p-8 rounded-2xl shadow-2xl border animate-scaleIn">
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-3 text-center">
            Confirm Action
          </h2>

          {/* Message */}
          <p className="text-gray-600 text-lg mb-6 text-center">
            {message}
          </p>

          {/* Buttons */}
          <div className="flex justify-center gap-4">
           

            {/* YES */}
            <button
              onClick={() => {
                onYes();
                toast.dismiss(t.id);
              }}
              className="px-6 py-3 text-lg bg-red-600 text-white rounded-xl hover:bg-red-700 transition shadow-md"
            >
              Yes Cancel

            </button>




             {/* NO */}
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-6 py-3 text-lg bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition"
            >
              No
            </button>
          </div>
        </div>
  
    ),
   {
    duration: Infinity,
    position: "top-center",
    style: {
     
      boxShadow: "none",
      padding: 0,
    },
  }
  );
};

export default confirmRemove;
