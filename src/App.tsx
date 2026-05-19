/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import { useState } from 'react';

export default function App() {
  const [sessionKey, setSessionKey] = useState(0);

  const handleNewSession = () => {
    setSessionKey(prev => prev + 1);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar onNewSession={handleNewSession} />
      <ChatInterface key={sessionKey} />
    </div>
  );
}
