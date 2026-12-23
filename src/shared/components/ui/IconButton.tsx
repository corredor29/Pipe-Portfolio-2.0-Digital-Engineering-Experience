import { Button, type ButtonProps } from './Button';
export function IconButton({
  'aria-label': label,
  ...props
}: ButtonProps & { 'aria-label': string }) {
  return <Button aria-label={label} {...props} />;
}
