import {
  Autocomplete,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addComment,
  dislikeComment,
  getComments,
  getGods,
  likeComment,
} from "../../api/helper";
import QueryWrapper from "./QueryWrapper";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/authContext";
import {
  actionsSx,
  bodySx,
  composerSx,
  dateSx,
  headSx,
  mentionSx,
  noteSx,
  postSx,
  replySx,
  sectionSx,
  threadSx,
  titleSx,
} from "../aiCSS/comment";
import { getGodColor, getGodStyle, getHandle } from "../utils";

const CommentSection = ({ targetKind, targetId }) => {
  const [body, setBody] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [mentions, setMentions] = useState([]);

  const queryClient = useQueryClient();

  const authContext = useContext(AuthContext);
  const isAuthenticated = authContext.isAuthenticated;
  const god = isAuthenticated ? authContext.god : null;
  const commentQuery = useQuery({
    queryKey: ["comments", targetKind, targetId],
    queryFn: () => getComments(targetKind, targetId),
  });

  const { data } = useQuery({
    queryKey: ["gods", {}],
    queryFn: () => getGods(),
  });

  const addMutation = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      setBody("");
      setMentions([]);
      setReplyTo(null);
      queryClient.invalidateQueries({
        queryKey: ["comments", targetKind, targetId],
      });
    },
  });

  const likeMutation = useMutation({
    mutationFn: likeComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", targetKind, targetId],
      });
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: dislikeComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", targetKind, targetId],
      });
    },
  });

  function actions(c) {
    const liked = god && c.likes.includes(god._id) ? true : false;
    const disliked = god && c.dislikes.includes(god._id) ? true : false;
    return (
      <Box sx={actionsSx}>
        <Button
          size="small"
          disabled={!isAuthenticated}
          variant={liked ? "contained" : "text"}
          onClick={() => likeMutation.mutate(c._id)}
        >
          Like {c.likes.length}
        </Button>
        <Button
          size="small"
          disabled={!isAuthenticated}
          variant={disliked ? "contained" : "text"}
          onClick={() => dislikeMutation.mutate(c._id)}
        >
          Dislike {c.dislikes.length}
        </Button>
        <Button
          size="small"
          disabled={!isAuthenticated}
          onClick={() => setReplyTo(c)}
        >
          Reply to this mf
        </Button>
      </Box>
    );
  }

  function handlePost() {
    const handles = [];
    for (let i in mentions) handles.push(getHandle(mentions[i].fullTitle));
    addMutation.mutate({
      targetKind,
      targetId,
      body,
      parentId: replyTo ? replyTo._id : null,
      mentions: handles,
    });
  }

  return (
    <QueryWrapper query={commentQuery}>
      {(comments) => {
        const threads = Object.values(comments);
        let totalComments = 0;
        for (let i = 0; i < threads.length; i++) {
          totalComments += threads[i].children.length + 1;
        }
        return (
          <Paper sx={sectionSx}>
            <Typography sx={titleSx}>All comments ({totalComments})</Typography>
            {isAuthenticated ? (
              <Box sx={composerSx}>
                {replyTo ? (
                  <Box>
                    Replying to{" "}
                    <Box
                      component="span"
                      sx={{
                        color: getGodColor(
                          replyTo.authorId.rank,
                          replyTo.authorId.honoraryCouncil,
                        ),
                      }}
                    >
                      {replyTo.authorId.name}
                    </Box>
                    <Button
                      onClick={() => {
                        setReplyTo(null);
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                ) : null}
                <TextField
                  multiline
                  fullWidth
                  minRows={2}
                  label={"Write a comment"}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                ></TextField>
                {addMutation.isError ? (
                  <Typography>{addMutation.error.message}</Typography>
                ) : null}
                <Autocomplete
                  multiple
                  options={data || []}
                  value={mentions}
                  onChange={(e, list) => setMentions(list)}
                  getOptionLabel={(god) => god.fullTitle}
                  renderInput={(params) => (
                    <TextField {...params} label="Gods" />
                  )}
                ></Autocomplete>
                <Button sx={postSx} onClick={handlePost}>
                  Post
                </Button>
              </Box>
            ) : (
              <Button component={Link} to="/login">
                Login to post stuff bruv
              </Button>
            )}
            {threads.map((thread) => {
              return (
                <Box key={thread._id} sx={threadSx}>
                  <Box sx={headSx}>
                    {getGodStyle(
                      thread.authorId.name,
                      thread.authorId.fullTitle,
                      thread.authorId.rank,
                      thread.authorId.honoraryCouncil,
                    )}
                    <Box sx={dateSx}>
                      {new Date(thread.createdAt).toLocaleDateString("en-IE")}
                    </Box>
                  </Box>
                  <Box sx={bodySx}>{thread.body}</Box>
                  <Box sx={mentionSx}>
                    {thread.mentions.length > 0
                      ? thread.mentions.map(
                          (mention, i) =>
                            "@" +
                            mention +
                            (i === thread.mentions.length - 1 ? "" : ", "),
                        )
                      : null}
                  </Box>
                  {actions(thread)}
                  {thread.children.map((comment) => {
                    let parent = thread.authorId;
                    for (let i in thread.children)
                      if (thread.children[i]._id === comment.parentId)
                        parent = thread.children[i].authorId;
                    return (
                      <Box sx={replySx} key={comment._id}>
                        <Box sx={headSx}>
                          {getGodStyle(
                            comment.authorId.name,
                            comment.authorId.fullTitle,
                            comment.authorId.rank,
                            comment.authorId.honoraryCouncil,
                          )}
                          <Box sx={dateSx}>
                            {new Date(comment.createdAt).toLocaleDateString(
                              "en-IE",
                            )}
                          </Box>
                        </Box>
                        <Box sx={noteSx}>
                          Replying to{" "}
                          <Box
                            component="span"
                            sx={{
                              color: getGodColor(
                                parent.rank,
                                parent.honoraryCouncil,
                              ),
                            }}
                          >
                            {parent.name}
                          </Box>
                        </Box>
                        <Box sx={bodySx}>{comment.body}</Box>
                        <Box sx={mentionSx}>
                          {comment.mentions.length > 0
                            ? comment.mentions.map(
                                (mention, i) =>
                                  "@" +
                                  mention +
                                  (i === comment.mentions.length - 1
                                    ? ""
                                    : ", "),
                              )
                            : null}
                        </Box>
                        {actions(comment)}
                      </Box>
                    );
                  })}
                </Box>
              );
            })}
          </Paper>
        );
      }}
    </QueryWrapper>
  );
};

export default CommentSection;
