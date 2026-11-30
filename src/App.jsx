import './App.css';
import { useState } from 'react';
import axios from 'axios';
import getRegionColor from "./helpers/getRegionColor.js";
import formatPopulation from "./helpers/formatPopulation.js";


function App() {
    const [countries, setCountries] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchedCountry, setSearchedCountry] = useState(null);
    const [error, setError] = useState('');
    const [showButton, setShowButton] = useState(true);

    async function fetchCountries() {
        setShowButton(false);
        try {
            const response = await axios.get("https://countries.dev/countries?fields=name,region,capital,flag,population&sort=population&order=asc")
            setCountries(response.data);
        } catch (e) {
            console.error(e);
        }
    }

    async function searchCountry(e) {
        e.preventDefault();
        setSearchedCountry(null);

        if (!searchQuery.trim()) return;

        try {
            const searchResponse = await axios.get(`https://countries.dev/name/${searchQuery}`);
            const country = Array.isArray(searchResponse.data) ? searchResponse.data[0] : searchResponse.data;
            console.log(country);
            setSearchedCountry(country);
            setSearchQuery('');
            setError('');
        } catch (e) {
            console.error(e);
            setError(`${searchQuery} bestaat niet. Probeer het opnieuw`);
        }
    }
    return (
        <>
            <header>
                <img src='../src/assets/world_map.png' alt='world map'></img>
            </header>
            <main>
                <section className='container'>
                    <h2>World regions</h2>
                    {showButton && (
                    <button
                        type="button"
                        className="fetch-button"
                        onClick={fetchCountries}
                    >Alle landen ophalen</button>
                        )}
                    <ul className="country-list">
                        {countries.map((country) => (
                            <li key={country.name}>

                                <span className="flag">{country.flag}</span>
                                <span className={getRegionColor(country.region)}>
                                    {country.name}
                                </span>
                                <p className="population">Has a population of {country.population} people</p>


                            </li>
                        ))}
                    </ul>
                </section>
                <section className='country-search'>
                    <h2>Search country information</h2>
                    <form onSubmit={searchCountry} className='search-bar'>
                    <input type='text' placeholder='Bijvoorbeeld Nederland of Peru'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}/>
                        <button type="submit">Search</button>
                    </form>
                    {error && <p className="error-message">{error}</p>}

                    {searchedCountry && (
                        <div className="country-result">
                            <span className="flag">{searchedCountry.flag}</span>
                            <span className={getRegionColor(searchedCountry.region)}>
                                {searchedCountry.name}
                            </span>
                            <p>
                                {searchedCountry.name} is situated in {searchedCountry.subregion || searchedCountry.region} and the capital is {searchedCountry.capital}
                            </p>
                            <p>
                                It has a population of {formatPopulation(searchedCountry.population)} million people and it borders with {searchedCountry.borders ? searchedCountry.borders.length : 0} neighboring countries
                            </p>
                            <p>
                                Websites can be found on {searchedCountry.topLevelDomain?.[0] || searchedCountry.tlds?.[0]} domains
                            </p>
                        </div>
                    )}
                </section>
            </main>

        </>
    )
}

export default App
