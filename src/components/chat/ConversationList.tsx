import { Box, List, ListItem, ListItemButton, ListItemText, Typography, Button, CircularProgress, Badge } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useConversations } from '../../hooks/useConversations';
import { useChatStore } from '../../store/chatStore';
import { formatDistanceToNow } from '../../utils/utils';

interface ConversationListProps {
  onNewChat: () => void;
}

export const ConversationList = ({ onNewChat }: ConversationListProps) => {
  const { data: conversations, isLoading } = useConversations();
  const { setSelectedConversation } = useChatStore();

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        bgcolor: 'background.default',
        position: 'relative',
      }}
    >
      {/* Sticky Header */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 2,
          bgcolor: 'background.paper',
          p: { xs: 1.5, sm: 2 },
          borderBottom: 1,
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant="h6" sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' }, fontWeight: 600 }}>
          Conversations
        </Typography>
        {/* You can add a close button here if needed for mobile */}
      </Box>

      {/* Conversations List */}
      <Box sx={{ flexGrow: 1, minHeight: 0, overflow: 'hidden', pb: { xs: 7, sm: 2 } }}>
        <List
          sx={{
            maxHeight: { xs: 'calc(100dvh - 180px)', sm: 'calc(100vh - 220px)' },
            overflowY: 'auto',
            px: { xs: 0.5, sm: 1 },
            minHeight: 0,
          }}
        >
          {conversations && conversations.length > 0 ? (
            conversations.map((conv) => (
              <ListItem key={conv.$id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => setSelectedConversation(conv)}
                  sx={{
                    px: { xs: 1, sm: 2 },
                    py: { xs: 1.25, sm: 1.5 },
                    borderRadius: 2,
                    mb: 0.5,
                  }}
                >
                  <Badge 
                    badgeContent={conv.unreadCount} 
                    color="error"
                    sx={{ width: '100%' }}
                  >
                    <ListItemText
                      sx={{ width: '100%' }}
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography
                            component="span"
                            variant="subtitle2"
                            sx={{ 
                              fontWeight: conv.unreadCount > 0 ? 600 : 400,
                              fontSize: { xs: '1rem', sm: '1.05rem' },
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              maxWidth: { xs: 140, sm: 180 }
                            }}
                          >
                            {conv.otherUser.name}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Box component="span">
                          <Typography
                            component="span"
                            variant="body2"
                            sx={{
                              display: 'block',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              fontWeight: conv.unreadCount > 0 ? 500 : 400,
                              fontSize: { xs: '0.9rem', sm: '0.95rem' },
                              maxWidth: { xs: 140, sm: 180 }
                            }}
                          >
                            {conv.lastMessage || 'No messages yet'}
                          </Typography>
                          {conv.lastMessageTime && (
                            <Typography component="span" variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.8rem' } }}>
                              {formatDistanceToNow(conv.lastMessageTime)}
                            </Typography>
                          )}
                        </Box>
                      }
                    />
                  </Badge>
                </ListItemButton>
              </ListItem>
            ))
          ) : (
            <Box sx={{ p: { xs: 2, sm: 4 }, textAlign: 'center' }}>
              <Typography color="text.secondary" sx={{ fontSize: { xs: '1rem', sm: '1.05rem' } }}>
                No conversations yet. Start a new chat!
              </Typography>
            </Box>
          )}
        </List>
      </Box>

      {/* Sticky New Chat Button at Bottom */}
      <Box
        sx={{
          position: { xs: 'fixed', sm: 'static' },
          left: 0,
          bottom: 0,
          width: { xs: '100vw', sm: 'auto' },
          zIndex: 3,
          bgcolor: 'background.paper',
          p: { xs: 1.5, sm: 2 },
          borderTop: 1,
          borderColor: 'divider',
          boxShadow: { xs: '0 -2px 8px rgba(0,0,0,0.08)', sm: 'none' },
        }}
      >
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onNewChat}
          sx={{
            fontSize: { xs: '1rem', sm: '1.05rem' },
            py: { xs: 1.25, sm: 1.5 },
            borderRadius: 2,
            boxShadow: { xs: 1, sm: 2 },
          }}
        >
          New Chat
        </Button>
      </Box>
    </Box>
  );
};
