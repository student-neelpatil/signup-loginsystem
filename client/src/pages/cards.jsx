import React, { useContext, useEffect, useState } from "react";
import { Authcontext } from "../context/authcontext";
import axios from "axios";

const Cards = () => {
  const { backendurl } = useContext(Authcontext);
  const [cards, setCards] = useState([]); // store all cards

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await axios.get(`${backendurl}/api/cards`);
        setCards(res.data); // set entire card array
      } catch (error) {
        console.error("Error fetching cards:", error);
      }
    };

    fetchCards();
  }, [backendurl]);

  return (
    <div className="flex flex-wrap gap-4 p-10">
      {cards.map((card) => (
        <div
          key={card._id}
          className="bg-gray-200 h-[300px] w-[400px] shadow-black shadow-xl/20 p-[20px]"
        >
          <div>
            <h3 className="text-lg font-medium text-gray-900">{card.title}</h3>
            <p className="mt-1 text-sm text-gray-700">{card.name}</p>
            <p className="mt-4 text-sm text-gray-700">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
