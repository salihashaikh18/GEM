import { Component, type ErrorInfo, type ReactNode } from 'react';
interface Props {children:ReactNode;}
interface State {failed:boolean;}
export default class ErrorBoundary extends Component<Props,State>{
 state:State={failed:false};
 static getDerivedStateFromError():State{return {failed:true};}
 componentDidCatch(error:Error,info:ErrorInfo){console.error('GEM rendering error',error,info);}
 render(){if(this.state.failed)return <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background p-8 text-center"><h1 className="text-3xl font-bold">The demo could not load.</h1><p className="max-w-md text-muted">Local sample data may be damaged. Resetting the browser demo data can restore the workspace.</p><button className="btn-primary" onClick={()=>{localStorage.removeItem('gem-data-v1');localStorage.removeItem('gem-session');this.setState({failed:false});}}>Reset local demo and retry</button></main>;return this.props.children;}
}
