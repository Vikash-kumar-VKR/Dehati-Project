import { useEffect } from "react";

const useInfiniteScroll = ({
  isLoading,
  hasMore,
  isDisabled = false, // 🔥 search/category ke time OFF
  onLoadMore,
  offset = 400, 
}) => {
  useEffect(() => {
    if (isDisabled) return; 
 
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY + offset >=
        document.documentElement.scrollHeight
      ) {
        if (!isLoading && hasMore) {
          onLoadMore();
        }
      } 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading, hasMore, isDisabled, onLoadMore, offset]);
};

export default useInfiniteScroll;
