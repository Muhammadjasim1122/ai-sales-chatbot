import { useEffect } from "react";

export default function GoogleReviews() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="my-5">
      <div
        className="elfsight-app-d79ba6b0-8321-4735-a812-0bf0db6fd72f"
        data-elfsight-app-lazy
      ></div>
    </div>
  );
}
