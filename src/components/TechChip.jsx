const TechChip = ({ lang, className = '' }) => {
  const styles = {
    backgroundColor: lang.backgroundColor,
    color: lang.color,
  };
  return (
    <li
      style={styles}
      className={className}
    >
      {lang.name}
    </li>
  );
};

export default TechChip;
