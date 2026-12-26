export interface CopyPlaceholderProps {
  heading?: string;
  note?: string;
  lines?: number;
  tone?: "light" | "dark";
  label?: string;
  className?: string;
}

/**
 * Pending-copy panels are not shown to visitors. Sections that only held
 * a placeholder render nothing until approved copy is added.
 */
export function CopyPlaceholder(_props: CopyPlaceholderProps) {
  return null;
}

export default CopyPlaceholder;
