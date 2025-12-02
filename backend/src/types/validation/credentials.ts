import { DBCredentials } from "../credentials";



export function isValidDBCredentials(obj: unknown): asserts obj is DBCredentials {
  if (obj == undefined || obj == null) {
    throw new Error('Provided data is undefined or null');
  }

  if (typeof(obj)!='object') {
    throw new Error('Provided data is not an object');
  }
  const credentials = obj as DBCredentials;
  const {
    type,
    project_id,
    private_key_id,
    private_key,
    client_email,
    client_id,
    auth_uri,
    token_uri,
    auth_provider_x509_cert_url,
    client_x509_cert_url,
    universe_domain
  } = credentials;

  if (!type) throw new Error('Missing property: type');
  if (!project_id) throw new Error('Missing property: project_id');
  if (!private_key_id) throw new Error('Missing property: private_key_id');
  if (!private_key) throw new Error('Missing property: private_key');
  if (!client_email) throw new Error('Missing property: client_email');
  if (!client_id) throw new Error('Missing property: client_id');
  if (!auth_uri) throw new Error('Missing property: auth_uri');
  if (!token_uri) throw new Error('Missing property: token_uri');
  if (!auth_provider_x509_cert_url) throw new Error('Missing property: auth_provider_x509_cert_url');
  if (!client_x509_cert_url) throw new Error('Missing property: client_x509_cert_url');
  if (!universe_domain) throw new Error('Missing property: universe_domain');
}
