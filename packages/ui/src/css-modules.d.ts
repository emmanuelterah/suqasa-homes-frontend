/** Type declaration for CSS modules imported by components in this package. */
declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
