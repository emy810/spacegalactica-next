"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
import RoverPhoto from "@/components/RoverPhoto";

const API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY;

const NASA_URLs = {
  astronomyPicOfTheDay: `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`,
  marsRoverPhoto: `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1004&api_key=${API_KEY}`,
};

export default function NasaCollaborationPage() {
  const [dailyImg, setDailyImg] = useState({});
  const [roverPhoto, setRoverPhoto] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoverPhotos = async () => {
      try {
        const response = await fetch("/api/rover");
        if (!response.ok) throw new Error("Failed to fetch rover photos");

        const data = await response.json();
        setRoverPhoto(data);
        setError(null);
      } catch (err) {
        console.error("Rover fetch error:", err);
        setError("Failed to load rover photo");
      }
    };

    const fetchDailyImg = async () => {
      try {
        const response = await fetch(NASA_URLs.astronomyPicOfTheDay);
        if (!response.ok) throw new Error("Failed to fetch APOD");

        const data = await response.json();
        setDailyImg(data);
      } catch (err) {
        console.error("APOD fetch error:", err);
        setError("Failed to load Astronomy Picture of the Day");
      }
    };

    fetchRoverPhotos();
    fetchDailyImg();
  }, []);

  return (
    <div className={styles.wrapper}>
      <main className={styles.main}>
        <h1>Collaboration with NASA</h1>

        <section className={styles.card}>
          <h2>Astronomy Picture of the Day</h2>

          {error ? (
            <p className={styles.error}>{error}</p>
          ) : !dailyImg?.url ? (
            <p>Loading Astronomy Picture of the Day...</p>
          ) : (
            <>
              <h3>{dailyImg.title}</h3>
              <img
                className={styles.nasaPicOfTheDayImg}
                src={dailyImg.url}
                alt={dailyImg.title}
              />
              <p>{dailyImg.explanation}</p>
            </>
          )}
        </section>

        <section className={styles.card}>
          <h2>Rover Photos</h2>

          {roverPhoto?.photos?.length ? (
            <div className={styles.roverGrid}>
              {roverPhoto.photos.map((photo) => (
                <RoverPhoto
                  key={photo.id}
                  src={photo.img_src}
                  date={photo.earth_date}
                  roverName={photo.rover.name}
                />
              ))}
            </div>
          ) : (
            <p>Loading rover photos...</p>
          )}
        </section>
      </main>
    </div>
  );
}
