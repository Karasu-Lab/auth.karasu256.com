export type Environment = 'local' | 'preview' | 'production';

export function getEnvironment(appEnv: string | undefined): Environment {
  return appEnv === 'local' || appEnv === 'preview' ? appEnv : 'production';
}
