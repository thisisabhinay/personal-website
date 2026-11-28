import { defineCollection } from "astro:content";
import { portfolioSchema } from "../schema";

const Portfolio = defineCollection({
	schema: portfolioSchema,
});

export const collections = {
	portfolio: Portfolio,
};
