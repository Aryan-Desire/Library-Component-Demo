import * as React from 'react';
// import styles from './LibraryDemo.module.scss';
import type { ILibraryDemoProps } from './ILibraryDemoProps';
// import { escape } from '@microsoft/sp-lodash-subset';
// import welcomeDark from '../assets/welcome-dark.png';
// import welcomeLight from '../assets/welcome-light.png';
import * as myLibrary from 'corporate-library';

export default class LibraryDemo extends React.Component<ILibraryDemoProps> {
  public render(): React.ReactElement<ILibraryDemoProps> {
    // const {
    //   description,
    //   isDarkTheme,
    //   environmentMessage,
    //   hasTeamsContext,
    //   userDisplayName
    // } = this.props;

    // Create an instance of library class
    const library = new myLibrary.CorporateLibraryLibrary();

    // Call library function 1
    const message = library.getWelcomeMessage("Aryan");

    // Call library function 2
    const result = library.add(10, 20);

    // Call library function 3
    const time = library.getCurrentTime();

    return (
      <div style={{padding:"20px"}}>
        <h2>SPFx Library Component Demo</h2>
        <h3>Welcome Message:</h3>
        <p>{message}</p>
        <h3>Addition Result:</h3>
        <p>10 + 20 = ${result}</p>
        <h3>Time:</h3>
        <p>{time}</p>
      </div>
    );
  }
}
