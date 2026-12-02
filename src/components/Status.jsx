// Name: Your Name | RegNo: Your-Reg-No
export default function Status({ loading, error, onRetry }) {
  if (loading) return <div className="status loading">Loading study sessions...</div>;
  if (error) {
    return (
      <div className="status error">
        {error}{' '}
        {onRetry && <button className="btn ghost" onClick={onRetry}>Retry</button>}
      </div>
    );
  }
  return null;
}