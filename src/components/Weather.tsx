import Image from "next/image";

interface WeatherProps {
  data: {
    city: string;
    temperature: number;
    weather: string;
    humidity: number;
    windSpeed: number;
    icon: string;
  };
}

export const Weather = ({ data }: WeatherProps) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;

  return (
    <div className="mt-4 flex flex-col items-center">
      <h2 className="text-xl font-bold">{data.city}</h2>
      <p>Temperature: {data.temperature} °C</p>
      <div className="flex items-center">
        <p>Weather: {data.weather}</p>
        <Image src={iconUrl} alt={data.weather} width={30} height={30} />
      </div>
      <p>Humidity: {data.humidity}%</p>
      <p>Wind: {data.windSpeed} m/s</p>
    </div>
  );
};
