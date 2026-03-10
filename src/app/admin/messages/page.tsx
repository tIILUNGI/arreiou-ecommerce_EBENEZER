'use client';

import { useState } from 'react';
import { contactMessages } from '../../../data/mockData';
import { ContactMessage } from '../../../types';
import { 
  MagnifyingGlassIcon, 
  EnvelopeIcon,
  PhoneIcon,
  CheckIcon,
  XMarkIcon,
  ExclamationCircleIcon,
  ClockIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline';

export default function MessagesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'read' | 'replied' | 'closed'>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [replyText, setReplyText] = useState('');

  const filteredMessages = contactMessages.filter(message => {
    const matchesSearch = 
      message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || message.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-red-100 text-red-800';
      case 'read': return 'bg-blue-100 text-blue-800';
      case 'replied': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'new': return 'Nova';
      case 'read': return 'Lida';
      case 'replied': return 'Respondida';
      case 'closed': return 'Fechada';
      default: return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const handleReply = () => {
    if (replyText.trim()) {
      alert('Mensagem enviada com sucesso!');
      setReplyText('');
      setSelectedMessage(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mensagens de Contacto</h1>
        <p className="text-sm text-gray-500">{contactMessages.length} mensagens no total</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <ExclamationCircleIcon className="h-5 w-5 text-red-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Novas</p>
              <p className="text-lg font-bold text-gray-900">{contactMessages.filter(m => m.status === 'new').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <EnvelopeIcon className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Lidas</p>
              <p className="text-lg font-bold text-gray-900">{contactMessages.filter(m => m.status === 'read').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <PaperAirplaneIcon className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Respondidas</p>
              <p className="text-lg font-bold text-gray-900">{contactMessages.filter(m => m.status === 'replied').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-gray-100 rounded-lg">
              <CheckIcon className="h-5 w-5 text-gray-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Fechadas</p>
              <p className="text-lg font-bold text-gray-900">{contactMessages.filter(m => m.status === 'closed').length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Pesquisar mensagens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-arreiou-red focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-arreiou-red focus:border-transparent"
          >
            <option value="all">Todos os Estados</option>
            <option value="new">Novas</option>
            <option value="read">Lidas</option>
            <option value="replied">Respondidas</option>
            <option value="closed">Fechadas</option>
          </select>
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredMessages.map((message) => (
            <div 
              key={message.id} 
              className={`p-4 hover:bg-gray-50 cursor-pointer ${message.status === 'new' ? 'bg-red-50' : ''}`}
              onClick={() => setSelectedMessage(message)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-gray-900">{message.name}</h4>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(message.status)}`}>
                      {getStatusLabel(message.status)}
                    </span>
                    <ExclamationCircleIcon className={`h-4 w-4 ${getPriorityColor(message.priority)}`} />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{message.subject}</p>
                  <p className="text-sm text-gray-500 truncate mt-1">{message.message}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center">
                      <EnvelopeIcon className="h-3 w-3 mr-1" />
                      {message.email}
                    </span>
                    {message.phone && (
                      <span className="flex items-center">
                        <PhoneIcon className="h-3 w-3 mr-1" />
                        {message.phone}
                      </span>
                    )}
                    <span className="flex items-center">
                      <ClockIcon className="h-3 w-3 mr-1" />
                      {new Date(message.createdAt).toLocaleDateString('pt-AO')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredMessages.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Nenhuma mensagem encontrada
          </div>
        )}
      </div>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={() => setSelectedMessage(null)}></div>
            </div>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedMessage.subject}</h3>
                    <p className="text-sm text-gray-500">
                      Recebida em {new Date(selectedMessage.createdAt).toLocaleString('pt-AO')}
                    </p>
                  </div>
                  <button onClick={() => setSelectedMessage(null)} className="text-gray-400 hover:text-gray-500">
                    ×
                  </button>
                </div>

                {/* Sender Info */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 h-10 w-10 bg-arreiou-red/10 rounded-full flex items-center justify-center">
                      <EnvelopeIcon className="h-5 w-5 text-arreiou-red" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{selectedMessage.name}</p>
                      <p className="text-sm text-gray-500">{selectedMessage.email}</p>
                      {selectedMessage.phone && (
                        <p className="text-sm text-gray-500">{selectedMessage.phone}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Message Content */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Mensagem</h4>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 whitespace-pre-wrap">{selectedMessage.message}</p>
                  </div>
                </div>

                {/* Reply Section */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Responder</h4>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-arreiou-red focus:border-transparent"
                    placeholder="Escreva a sua resposta..."
                  />
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  onClick={handleReply}
                  className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-arreiou-red text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm"
                >
                  <PaperAirplaneIcon className="h-4 w-4 mr-2" />
                  Enviar Resposta
                </button>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
