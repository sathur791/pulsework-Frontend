export default function Notice({error,success}){if(!error&&!success)return null;return <div className={`notice ${error?'error':'success'}`} role="alert">{error||success}</div>}
