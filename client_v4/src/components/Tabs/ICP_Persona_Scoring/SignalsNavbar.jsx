import React, { useEffect } from "react";
import { useRecoilState } from "recoil";
import { selectedSignalCategoryAtom } from "../../../store";

const topNavs = ["All", "Profile", "Tech Stack", "Relevancy Signals"];

const SignalsNavbar = () => {
  const [selectedCategory, setSelectedCategory] = useRecoilState(
    selectedSignalCategoryAtom
  );

  useEffect(() => {
    setSelectedCategory("All");
  }, []);

  return (
    <div className="flex gap-4 border-b relative">
      {topNavs.map((nav, index) => (
        <p
          key={index}
          className={`${
            selectedCategory === nav
              ? "text-primary border-b border-primary"
              : "text-character"
          } pb-2 h5_Regular cursor-pointer duration-300 ease-in-out`}
          onClick={() => setSelectedCategory(nav)}
        >
          {nav}
        </p>
      ))}
    </div>
  );
};

export default SignalsNavbar;
