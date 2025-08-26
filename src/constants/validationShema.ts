import * as Yup from "yup";

export const WeatherSchema = Yup.object().shape({
  city: Yup.string()
    .min(2, "City must be at least 2 characters")
    .max(50, "City must be at most 50 characters")
    .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ\s-]+$/, "City can only contain letters, spaces, and dashes")
    .required("City is required"),
});
