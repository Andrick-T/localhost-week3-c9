import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import TransactionList from './TransactionList';

export default function FinanceApp() {
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        document.title = searchQuery ? `Searching for "${searchQuery}"` : 'Personal Finance Manager';
    }, [searchQuery]);

    return (
        <div className="finance-app">
            <h1>Personal Finance Manager</h1>
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <TransactionList searchQuery={searchQuery} />
        </div>
    );
}

/*
1. We put the state and logic for managing the search query in the FinanceApp component, which is the parent of both SearchBar and TransactionList. This way, we can easily pass the search query down to both components as props.

The SearchBar component is responsible for rendering the input field and updating the search query state in the parent component whenever the user types something. It receives the current search query and the function to update it as props.

The TransactionList component receives the search query as a prop and filters the list of transactions based on that query. It renders the filtered list of transactions accordingly.

We also use the useEffect hook in the FinanceApp component to update the document title based on the current search query, providing a better user experience.

2. A controlled component is a component that does not maintain its own state but instead receives its value and any changes to that value from its parent component via props. In this case, the SearchBar component is a controlled component because it receives the current search query and the function to update it from the FinanceApp component. The SearchBar does not manage its own state for the input value; instead, it relies on the parent component to control it. This allows for better synchronization between the SearchBar and TransactionList components, as they both rely on the same source of truth for the search query.

3. We filter in the TransactionList component because it is responsible for displaying the list of transactions. By filtering the transactions in this component, we can keep the logic for displaying the transactions separate from the logic for managing the search query. This separation of concerns makes our code cleaner and easier to maintain. The FinanceApp component manages the state for the search query, while the TransactionList component focuses on rendering the transactions based on that query.

*/