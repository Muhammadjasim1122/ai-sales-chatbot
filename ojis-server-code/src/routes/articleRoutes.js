import express from "express";
import { addArticle , getArticle ,deleteArticle , getArticleById,updateArticle, getArticleBySlug} from "../controllers/articleController.js";

const router = express.Router();


router.post("/add", addArticle);
router.post("/update", updateArticle);
router.get("/get", getArticle);
router.post("/delete", deleteArticle);
router.get("/:id", getArticleById);
router.get("/slug/:slug", getArticleBySlug);

export default router;
