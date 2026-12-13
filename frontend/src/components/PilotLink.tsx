import { Link, type LinkProps } from 'react-router-dom';
import { useLocale } from '../hooks/useLocale';

export default function PilotLink({ to, ...props }: LinkProps & { to: string }) {
  const { link } = useLocale();
  return <Link to={link(to)} {...props} />;
}
