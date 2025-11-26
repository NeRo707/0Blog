import { useState } from 'react';
import { 
  Fab, 
  Badge, 
  Drawer, 
  Box, 
  IconButton, 
  Typography,
  Paper,
} from '@mui/material';
import { 
  ChatBubble as ChatIcon, 
  Close as CloseIcon,
  ArrowBack as BackIcon,
} from '@mui/icons-material';
import { useChatStore } from '../../store/chatStore';
import { useUnreadCount } from '../../hooks/useUnreadCount';
import { useChatRealtime } from '../../hooks/useChatRealtime';
import { useAuthStore } from '../../store/authStore';
import { ConversationList } from './ConversationList';
import { ChatWindow } from './ChatWindow';
import { UserSearchDialog } from './UserSearchDialog';

export const ChatBubble = () => {
  const { isOpen, setIsOpen, selectedConversation, setSelectedConversation } = useChatStore();
  const { user } = useAuthStore();
  const { data: unreadCount = 0 } = useUnreadCount();
  const [searchOpen, setSearchOpen] = useState(false);

  // Subscribe to realtime updates
  useChatRealtime(user?.id);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedConversation(null);
  };

  const handleBack = () => {
    setSelectedConversation(null);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <Fab
        color="primary"
        aria-label="chat"
        sx={{
          position: 'fixed',
          bottom: { xs: 16, sm: 24 },
          left: { xs: 16, sm: 24 },
          zIndex: 1000,
          boxShadow: 3,
        }}
        onClick={handleToggle}
      >
        <Badge badgeContent={unreadCount} color="error">
          <ChatIcon />
        </Badge>
      </Fab>

      {/* Chat Drawer */}
      <Drawer
        anchor="left"
        open={isOpen}
        onClose={handleClose}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100vw', sm: 400 },
            maxWidth: '100vw',
            height: '100dvh',
            borderRadius: { xs: 0, sm: '0 8px 8px 0' },
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            p: 0,
          },
        }}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0, p: 0 }}>
          {/* Header */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 1, sm: 2 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: 0,
              minHeight: { xs: 48, sm: 64 },
              flexShrink: 0,
              position: 'sticky',
              top: 0,
              zIndex: 2,
              bgcolor: 'background.paper',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {selectedConversation && (
                <IconButton size="small" onClick={handleBack}>
                  <BackIcon />
                </IconButton>
              )}
              <Typography 
                variant="h6" 
                sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
              >
                {selectedConversation ? 'Chat' : 'Messages'}
              </Typography>
            </Box>
            <IconButton size="small" onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Paper>

          {/* Content */}
          <Box sx={{ flexGrow: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            {selectedConversation ? (
              <ChatWindow conversation={selectedConversation} />
            ) : (
              <ConversationList onNewChat={() => setSearchOpen(true)} />
            )}
          </Box>
        </Box>
      </Drawer>

      {/* User Search Dialog */}
      <UserSearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
};
