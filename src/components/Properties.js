import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './properties.css';
import { MdKingBed, MdLocationOn } from 'react-icons/md'
import Map from './Map';
import { GoHeart } from 'react-icons/go';
import { FaFilter, FaSearch } from 'react-icons/fa';
import { GiMoneyStack } from "react-icons/gi";
import Hero from './Hero';
import property1 from "../Assets/properties.jpg"


function Properties() {
  const [searchQuery, setSearchQuery] = useState('');
  const [address, setAddress] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); 

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://suqasa-backend.onrender.com/properties"
        );
        const data = await response.json();
        setAddress(data.map(property => property.address).filter((v, i, a) => a.indexOf(v) === i));
        setProperties(data);
        setFilteredProperties(data); // Display all properties initially
        setLoading(false);
      } catch (error) {
        setError("Error fetching data. Please try again later.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddressChange = (event) => {
    setSelectedAddress(event.target.value);
  };

  const handlePropertyChange = (event) => {
    setSelectedProperty(event.target.value);
  };

  const handleSearch = () => {
    let filtered = properties.slice();

    if (searchQuery) {
      filtered = filtered.filter(
        (property) =>
          property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedAddress) {
      filtered = filtered.filter(
        (property) => property.address === selectedAddress
      );
    }

    if (selectedProperty) {
      filtered = filtered.filter(
        (property) => property.propertyType === selectedProperty
      );
    }

    if (minPrice !== "" && maxPrice !== "") {
      filtered = filtered.filter(
        (property) =>
          parseInt(property.price) >= parseInt(minPrice) &&
          parseInt(property.price) <= parseInt(maxPrice)
      );
    }

    setFilteredProperties(filtered);
  };


  return (
    <>
      <Hero
        cName="hero-contact"
        heroImg={property1}
        title="Properties"
        btnClass="hide"
      />

      <div className='props'>
        <div className="SearchBar">
            <input
              className="searchBarInput"
              placeholder="Search for property or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="searchBarButton">
            <button onClick={handleSearch}>
            <FaSearch />
            </button>
            </div>
          </div>
        <div className='map-container'>
          <Map properties={filteredProperties} />
        </div>
        <div className='properties'>
          <div className="FilterSearch">
            <div className="select">
              <div>
                <label >Location: </label>
                <select
                  className="prolo"
                  value={selectedAddress}
                  onChange={handleAddressChange}
                >
                  <option value="">
                    Select Location
                  </option>
                  {address.map((location, index) => (
                    <option key={index} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
              <div className="property">
                <label>Property Type: </label>
                <select
                  value={selectedProperty}
                  onChange={handlePropertyChange}
                >
                  <option value="">
                    Select Property Type
                  </option>
                  {properties.map((property, index) => (
                    <option key={index} value={property.propertyType}>
                      {property.propertyType}
                    </option>
                  ))}
                </select>
              </div>
            
            <div className="price">
              <input type='number'
                className="max"
                placeholder="Max. Price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
              <div>
              <input type='number'
                className="min"
                placeholder="Min. Price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              </div>
            </div>
            </div>
            <button className="searchbutton" onClick={handleSearch}>
              <FaFilter />
            </button>
          </div>

        <section className='listing'>
          <h1 className="katikati">Properties</h1>
          <div className="property-list">
            {filteredProperties.map((property) => (
              <div key={property.id} className="property-card">
                <div className='proImage'>
                  <img src={property.image} alt={property.name}/>
                  <button className="favourite-button" onClick={() => navigate('/login')}>
                    <GoHeart />
                  </button>
                </div>
                <h2>{property.name}</h2>
                <p><span><MdKingBed/></span> {property.rooms}</p>
                <p><span><MdLocationOn/></span> {property.address}</p>
                <p className="price-tag"><span><GiMoneyStack /></span> Price: Ksh {property.RentAmount}</p>
                <p className="status">Status: {property.status}</p>
                <p>{property.description}</p>
                <div>
                <button className='buttona'>View Details</button>
                </div>
              </div>
            ))}
          </div>
          </section>
        </div>
        
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
      </div>
    </>
  );
}

export default Properties;
