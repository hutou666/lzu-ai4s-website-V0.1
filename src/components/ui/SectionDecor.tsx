import { FieldLines } from "./FieldLines";
type DecorVariant = "light" | "light-alt" | "dark" | "dark-deep";
export function SectionDecor({
  variant = "light",
}: {
  variant?: DecorVariant;
}) {
  return (
    <FieldLines
      tone={variant.startsWith("light") ? "light" : "dark"}
      pattern={
        variant === "light-alt" || variant === "dark-deep" ? "traces" : "mesh"
      }
    />
  );
}
