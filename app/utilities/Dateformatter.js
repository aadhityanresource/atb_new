const Dateformatter = async (req, res) => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const formattedDate = `${dd}-${mm}-${yyyy}`;
  return formattedDate;
};

module.exports = { Dateformatter };
