export const Button = ({ className, size, children }) => {
  const baseClasses = "relaive overflow-hidden rounded-full font-medium focus:outline-none focus-visible:";

  const classes = baseClasses;
  return (
    <button className={classes}>
      <span className="relative flex items-center justify-center gap-2">{children}</span>
    </button>
  )
}