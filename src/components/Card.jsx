function Card({ content, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      {content}
    </div>
  );
}

export default Card;
