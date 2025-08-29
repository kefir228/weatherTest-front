import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { weatherReasponse } from "@/redux/feature/weatherTypes";

export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL }),
  endpoints: (builder) => ({
    getWeather: builder.query<weatherReasponse, string>({
      query: (city) => `weather?city=${city}`,
      keepUnusedDataFor: 600,
    }),
  }),
});

export const { useGetWeatherQuery, useLazyGetWeatherQuery } = weatherApi;
