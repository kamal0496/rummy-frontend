import { GAME_STATUS_LABEL } from '../utils/constants';

export default function StatusBadge({ status }) {
  const modifier = status.toLowerCase().replaceAll('_', '-');
  return <span className={`badge badge-${modifier}`}>{GAME_STATUS_LABEL[status] ?? status}</span>;
}