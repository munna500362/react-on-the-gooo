import React, { useState } from 'react';
import './Country.css'

const Country = ({country}) => {

    const [visit, setvisit] = useState(country)
    const handlecountry = () =>{
        console.log("Visit")
    }
    // console.log(country.population.population)
    return (
        <div>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <p> Country Name: {country.name.common}</p>
            
            <p> Population: {country.population.population} & {country.population.population> 300000?"Big Country": "Small Country"}</p>
            <p>continents : {country.continents.continents}</p>
            <button className="CountryButton" onClick={handlecountry}>Not Visited</button>
        </div>
    );
};

export default Country;