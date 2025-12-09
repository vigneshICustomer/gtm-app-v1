import { Card } from "antd";
import RecipeRoutesHeader from "../../components/RecipeRoutesComponents/RecipeRoutesHeader";
import CreateRecipes from "../../components/RecipeRoutesComponents/CreateRecipes";
import RecipeRoutesFooter from "../../components/RecipeRoutesComponents/RecipeRoutesFooter";
import { getHeader } from "../../helpers/recipeHelpers.js";
import { useParams } from "react-router-dom";

const RecipesRoutes = () => {
  const footerThing = "to churn";
  const { text_to_show } = useParams();
  const header = getHeader(text_to_show);
  const startingWord = header?.split("in")?.[0]?.trim()
  const headerThings = 
    startingWord === "Churn Scores"
    ? ["customers", "churned customers"]
    : startingWord === "High Spenders"
    ? ["customers", "high spenders"]
    : startingWord === "Lead Scores"
    ? ["leads", "customers"]
    : startingWord === "Repeat Purchasers"
    ? ["customers", "repeat purchasers"]
    // : startingWord === "Likely Buyers"
    // ? ["customers"]
    : ["customers"]
  return (
    <Card className="my-4 mx-10 shadow-md">
      <div className="flex flex-col gap-4 justify-center px-7">
        <RecipeRoutesHeader headerThings={headerThings} />
        {headerThings?.map((headerThing, index) => (
          <CreateRecipes headerThing={headerThing} key={index} />
        ))}
        <RecipeRoutesFooter footerThing={footerThing} />
      </div>
    </Card>
  );
};

export default RecipesRoutes;
