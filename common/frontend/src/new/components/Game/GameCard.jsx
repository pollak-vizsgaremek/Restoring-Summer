import React from 'react';

export default function GameCard({ game, thumbnail, name, author }) {
	const image = thumbnail || game?.thumbnail || game?.image || game?.cover;
	const gameName = name || game?.name || game?.title || 'Untitled game';
	const gameAuthor = author || game?.author || game?.developer || 'Unknown author';

	return (
		<article className="game-card">
			{image ? (
				<img className="game-card__thumbnail" src={image} alt={`${gameName} thumbnail`} />
			) : (
				<div className="game-card__thumbnail game-card__thumbnail--empty" aria-hidden="true" />
			)}
			<div className="game-card__details">
				<h3 className="game-card__name">{gameName}</h3>
				<p className="game-card__author">By {gameAuthor}</p>
			</div>
		</article>
	);
}
