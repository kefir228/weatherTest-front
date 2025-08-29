"use client";
import { Form, Formik } from "formik";

import { Weather } from "@/components/Weather";
import { WeatherSchema } from "@/constants/validationShema";
import { useLazyGetWeatherQuery } from "@/redux/feature/weatherApi";
import { Button } from "@/ui/Button";
import Input from "@/ui/Input";
import ModalWrapper from "@/ui/ModalWrapper";
import { ServerErrorMessage } from "@/ui/ServerErrorMessage";
import { Title } from "@/ui/Title";

export default function Modal() {
  const [getWeather, { data, isLoading, isFetching, error: fetchError }] = useLazyGetWeatherQuery();
  const loading = isLoading || isFetching;

  return (
    <ModalWrapper
      className="fixed inset-0 bg-[#12130FEB] flex justify-center items-center z-50"
      childClassName="relative bg-[#F2EDE7] py-5 px-10 rounded-[20px] z-50 min-w-[660px] min-h-[540px] flex flex-col items-center justify-evenly"
    >
      <Title
        text="Weather forecast web interface"
        className="text-[#12130F] text-[32px] font-bold w-full text-center"
      />

      <Formik
        initialValues={{ city: "" }}
        validationSchema={WeatherSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await getWeather(values.city).unwrap();
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
          <>
            <Form className="flex flex-col items-center gap-20">
              <Input
                title="City"
                placeholder="Input city"
                type="text"
                name="city"
                className="bg-[#12130F] placeholder:text-[#F2EDE7] text-[#F2EDE7] pl-5 pr-3 py-2 rounded-[15px] outline-none w-[300px]"
                value={values.city}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.city && errors.city ? errors.city : undefined}
                disabled={loading || isSubmitting}
              />
              {fetchError ? (
                <ServerErrorMessage
                  fetchError={fetchError && "status" in fetchError ? fetchError : undefined}
                  onRetry={() => getWeather(values.city)}
                />
              ) : (
                <Button
                  title={loading ? "Loading..." : "Get the weather"}
                  className={`cursor-pointer bg-[#12130F] text-[#F2EDE7] p-2 rounded ${loading || isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                  type="submit"
                  disabled={loading || isSubmitting}
                />
              )}
            </Form>
          </>
        )}
      </Formik>

      {loading && (
        <div className="flex justify-center items-center mt-8">
          <div className="w-10 h-10 border-4 border-[#12130F] border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {data && !loading && <Weather data={data} />}
    </ModalWrapper>
  );
}
