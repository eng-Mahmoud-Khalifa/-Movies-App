
import Image from "next/image";
import styles from "./page.module.css";
async function getData() {
  const res = await fetch("https://fooapi.com/api/movies", {
    next: { revalidate: 10 }
  })
  return res.json();
}

export default async function Home() {
  const data = await getData();
      const movies= data?.data ||[];
  return (
    <div className={styles.page}>
      <main className={styles.main + " container fw-bolder m-auto "}>
        <h2>Welcome<br /> to Trending <br />Movies 🎬🎬 (ISR)</h2>
        <p className="tex-muted">Explore trending movies and enjoy your time! 😊🎬🎬</p>
        <div className="brdr w-100  mt-4"> </div>
        <div className="row">
          {movies.map((movie) => (
            <div className="col-md-2 g-2" key={movie.id}>
              <div className="h-100 text-center p-2">
                <Image
                  src={movie.poster}
                  className="card-img-top"
                  alt={movie.title}
                  width={200}
                  height={300}
                />
                <h5 className="card-title">{movie.title}</h5>
              </div>
            </div>
          ))}
        </div>

      </main>

    </div>
  );
}
