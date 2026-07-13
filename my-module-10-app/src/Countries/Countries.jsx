import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
import { jsx } from 'react/jsx-runtime';

const Countries = ({Countriespromise}) => {

    const CountriesValue = use(Countriespromise);
    const CountriesList = CountriesValue.countries
    // console.log(CountriesList)

    const [visitedCountry, setVisitedCountry] = useState([])

    const TotalVisitedCountry = (country) =>{
        // console.log("This is wrong",country)

        const visitedCountriesList = [...visitedCountry, country]
       setVisitedCountry(visitedCountriesList)
    }

    return (

        <div>
            <div>
                <h3>Here are the Total countries: {CountriesValue.countries.length}</h3>
                <p>Visited Country: {visitedCountry.length}</p>
                
                    <ol>
                            {
                               visitedCountry.map((country => <li>{country.name.common}</li>))
                            }
                    </ol>
                
            </div>
            <div className='countries-name'>
                {
                   CountriesList.map((country => (
                   <Country 
                   TotalVisitedCountry = {TotalVisitedCountry}
                   key={country.ccn3.ccn3} 
                   country={country}>
                   </Country>)))

                }
            </div>
        </div>

        
    );
};

export default Countries;