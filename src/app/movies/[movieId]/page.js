"use client"
import Image from 'next/image';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const Page = () => {
    const { movieId } = useParams()
    const [movieDetails, setMovieDetails] = useState(null);
    async function fetchMovieDetails(id) {
        try {
            const res = await fetch("https://fooapi.com/api/movies" + `/${id}`);
            const data = await res.json();
            setMovieDetails(data.data);
        } catch (error) {
            console.error("Error fetching movie details:", error);
        }
    }
    useEffect(() => {
        fetchMovieDetails(movieId);

    }, [movieId]);
    console.log(movieDetails);
    return (
        <div>
            <h1>product Details of {movieId}</h1>
            {movieDetails && (
                <div className='container'>
                    <div className="row">
                        <div className="col-md-4 p-2">
                    <Image src={movieDetails.poster} alt={movieDetails.title} width={400} height={600} />
                    </div>
                    <div className="col-md-8 p-2">
                        <h2>(CSR)</h2>
                    <h2>{movieDetails.title}</h2>
                    <h3>Actors: {movieDetails.actors}</h3>
                    <p>{movieDetails.plot}</p>
                    <p>Director: {movieDetails.director}</p>
                    <p>Writer: {movieDetails.writer}</p>
                    <p>Released: {movieDetails.released}</p>
                    <p>IMDB Rating: {movieDetails.imdbRating}</p>
                    <p>Box Office: {movieDetails.boxOffice}</p>
                    <p>Genre: {movieDetails.genre}</p>
                    <p>Runtime: {movieDetails.runtime}</p>
                    <p>Country: {movieDetails.country}</p>
                    <p>Awards: {movieDetails.awards}</p>
                    <p>Language: {movieDetails.language}</p>

                    </div>
        
</div>
                </div>
            )}

        </div>
    );
}

export default Page;
