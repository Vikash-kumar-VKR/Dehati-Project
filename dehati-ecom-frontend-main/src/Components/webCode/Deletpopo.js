import toast from "react-hot-toast";

const confirmToast = ({
  message = "Are you sure?",
  onConfirm,
  yesText = "Yes",
  noText = "No",
}) => {
  let isLoading = false;

  toast(
    (t) => (
      <div className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full mx-auto">
        <p className="font-semibold text-gray-800 text-lg mb-4">
          {message}
        </p>

        <div className="flex justify-end gap-3">
          {/* NO button */}
          <button
            type="button"
            disabled={isLoading}
            onClick={() => toast.dismiss(t.id)}
            className="px-5 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 disabled:opacity-50 transition"
          >
            {noText}
          </button>

          {/* YES button */}
          <button
            type="button"
            onClick={async () => {
              if (isLoading) return;
              isLoading = true;

              toast.loading("Processing...", { id: t.id });

              try {
                await onConfirm?.();
                toast.dismiss(t.id);
              } catch (err) {
                toast.error("Action failed");
              }
            }}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            {yesText}
          </button>
        </div>
      </div>
    ),
    {
      duration: Infinity,
      position: "top-center",
    }
  );
};

export default confirmToast;
