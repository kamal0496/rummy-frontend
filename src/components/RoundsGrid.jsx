import { ROUND_STATUS_LABEL, ROUND_STATUS_SHORT } from '../utils/constants';
import { playersInSeatOrder } from '../utils/scoreboard';

export default function RoundsGrid({ rounds, standings }) {
  // ScoreResponse only has playerId, so names and totals come from the standings
  const players = playersInSeatOrder(standings);

  return (
    <section>
      <h2 className="section-title">Rounds</h2>

      {rounds.length === 0 ? (
        <p className="muted">No rounds played yet.</p>
      ) : (
        <>
          <div className="table-scroll">
            <table className="rounds-table">
              <thead>
                <tr>
                  <th scope="col">Round</th>
                  {players.map((player) => (
                    <th
                      key={player.playerId}
                      scope="col"
                      className={player.isOut ? 'col-out' : ''}
                    >
                      {player.playerName}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rounds.map((round) => {
                  const scoreByPlayer = new Map(round.scores.map((s) => [s.playerId, s]));
                  return (
                    <tr key={round.round}>
                      <th scope="row">{round.round}</th>
                      {players.map((player) => (
                        <ScoreCell key={player.playerId} score={scoreByPlayer.get(player.playerId)} />
                      ))}
                    </tr>
                  );
                })}
              </tbody>

              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  {players.map((player) => (
                    <td key={player.playerId} className={player.isOut ? 'col-out' : ''}>
                      {player.totalScore}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="muted legend">
            W = winner · FD = first drop · MD = middle drop · FC = full count
          </p>
        </>
      )}
    </section>
  );
}

function ScoreCell({ score }) {
  // No row means the player wasn't in that round (eliminated earlier)
  if (!score) return <td className="cell-empty">–</td>;

  const tag = ROUND_STATUS_SHORT[score.roundStatus];
  return (
    <td title={ROUND_STATUS_LABEL[score.roundStatus]}>
      {score.score}
      {tag && <sup className="cell-tag">{tag}</sup>}
    </td>
  );
}