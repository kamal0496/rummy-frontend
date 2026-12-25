import GameForm from '../components/GameForm';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function CreateGamePage() {
  useDocumentTitle('New game');

  return (
    <section>
      <h1>New game</h1>
      <GameForm />
    </section>
  );
}