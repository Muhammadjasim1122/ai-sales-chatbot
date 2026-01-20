import React from "react";

const CardList = ({ cards, onSelectCard }) => {
    return (
        <div className="card-list">
            <h3 className="fw-bold">Your Cards:</h3>
            <ul>
                {cards.map((card, index) => (
                    <li key={index} onClick={() => onSelectCard(card)}>
                        <p>Card Type: {card.type}</p>
                        <p>Card Number: **** **** **** {card.number.slice(-4)}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CardList;
