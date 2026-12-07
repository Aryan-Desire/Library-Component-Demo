export class CorporateLibraryLibrary {

  // Function 1: Return a welcome message
  public getWelcomeMessage(name: string): string {
    return `Hello ${name}! Welcome to SPFx Library Demo.`;
  }

  // Function 2: Add two numbers
  public add(num1: number, num2: number): number {
    return num1 + num2;
  }

  // Function 3: Get current time
  public getCurrentTime(): string {
    return 'The current time as returned from the corporate library is ' + new Date().toTimeString();
  }
}
