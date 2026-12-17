export function hasWriteAccess(god) {
  return (
    (god.rank >= 1 && god.rank <= 7) || god.rank === 9 || god.honoraryCouncil
  );
}

export const canWrite = async (req, res, next) => {
  if (hasWriteAccess(req.user)) next();
  else
    return res.status(403).json({
      success: false,
      msg: "Missing editing permissions. Try ascending.",
    });
};

export const isAdmin = async (req, res, next) => {
  if (req.user.rank === 9) next();
  else
    return res.status(403).json({
      success: false,
      msg: "Not an admin.",
    });
};
