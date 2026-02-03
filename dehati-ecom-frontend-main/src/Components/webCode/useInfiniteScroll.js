import { useEffect, useRef } from "react";

const useInfiniteScroll = ({ loadMore, hasMore, isLoading }) => {
  const fetchingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (fetchingRef.current) return;

      const scrollTop = document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.offsetHeight;

      if (scrollTop + windowHeight >= docHeight - 150) {
        if (hasMore && !isLoading) {
          fetchingRef.current = true;

          loadMore().finally(() => {
            fetchingRef.current = false;
          });
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasMore, isLoading, loadMore]);
};

export default useInfiniteScroll;
