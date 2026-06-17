import * as React from 'react';

export interface CounterState {
  count?: number;
  animatiing: boolean;
  animatingClass: string;
}

export interface ICounterProps {
  onCountChange: (count: number) => void;
  initialCount: number;
}

export class Counter extends React.Component<ICounterProps, CounterState> {

  timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor(props: ICounterProps) {
    super(props);
    this.state = {
      count: props.initialCount ?? 0,
      animatiing: false,
      animatingClass: ''
    };
  }

  componentDidUpdate(prevProps: ICounterProps): void {
    if (prevProps.initialCount !== this.props.initialCount) {
      this.setState({ count: this.props.initialCount ?? 0 });
    }
  }

  animateAndSetState = (newCount: number, animationClass: string) : void => {
    this.setState({ animatiing: true, animatingClass: animationClass }, () => {
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }

      this.timeoutId = setTimeout(() => {
        this.setState({ count: newCount, animatiing: false, animatingClass: '' });
        this.props.onCountChange(newCount);
      }, 300); // Duration of the animation in milliseconds
    });
  }


  increment = () : void => {
    this.animateAndSetState((this.state.count ?? 0) + 1, 'flip-right'); 
  }

  decrement = () : void => {
    this.animateAndSetState((this.state.count ?? 0) - 1, 'flip-left');
  }

  reset = () : void => {
    this.animateAndSetState(0, 'rotate-180');
  }

  public render(): React.ReactNode {
    return (
      <div>
        <h1>Counter App</h1>
        <p className={`count ${this.state.animatingClass}`}>{this.state.count}</p>
        <div className="buttons">
          <button onClick={this.increment}>Increment</button>
          <button onClick={this.decrement}>Decrement</button>
          <button onClick={this.reset}>Reset</button>
        </div>
      </div>   
    )
  }
}
