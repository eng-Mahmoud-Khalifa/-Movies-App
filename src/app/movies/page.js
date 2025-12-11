
import Image from "next/image";
import Link from "next/link";
import React from 'react';
async function getData() {
  const res = await fetch("https://fooapi.com/api/movies", {
    cache:"no-store"
  })
  return res.json();
}

const Page = async() => {
    const data = await getData();
      const movies= data?.data ||[];
    return (
        <>
            <div className="container mt-5">
                <h2>All Movies (ssr)</h2>
                <div className="row">
                    <div className="col-md-4 mb-3 d-flex align-items-center">
                        <div>
                            <div className="brdr w-50  mb-4"> </div>
                            <h2>Welcome<br /> to Trending <br />Movies</h2>
                            <p className="tex-muted">Explore trending movies and enjoy your time!</p>
                            <div className="brdr w-100  mt-4"> </div>
                        </div>
                    </div>
                    {movies.map(movie => (
                        <div className="col-md-2 g-2" key={movie.id}>
                            <div className="h-100 text-center p-2">
                                <Link href={`/movies/${movie.id}`}>
                                <Image src={movie.poster} className="card-img-top" alt={movie.title} width={200} height={300} />
                                <h5 className="card-title">{movie.title}</h5>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>

    );
}

export default Page;
