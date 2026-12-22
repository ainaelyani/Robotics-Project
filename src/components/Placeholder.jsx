// A clearly marked box for content a teammate still needs to fill in.
export default function Placeholder({ owner, file, children }) {
  return (
    <div className="placeholder">
      <span className="placeholder-tag">Placeholder</span>
      <div>{children}</div>
      {(owner || file) && (
        <p className="placeholder-meta">
          {owner && <>Owner: {owner}. </>}
          {file && (
            <>
              Edit <code>{file}</code>
            </>
          )}
        </p>
      )}
    </div>
  );
}
