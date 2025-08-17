const StatusButton = ({ title = '', text = '' }) => {
  return (
    <>
      {title != '' && <h2 className="status__title">{title}</h2>}
      <div className="status__text">
        <p>{text}</p>
      </div>
    </>
  );
};

export default StatusButton;
