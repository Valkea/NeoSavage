// Generated from R2.g4 by ANTLR 4.9.2
// jshint ignore: start
import antlr4 from 'antlr4';
import R2Listener from './R2Listener.js';
import R2Visitor from './R2Visitor.js';

const serializedATN = ["\u0003\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786",
    "\u5964\u0003B\u0146\u0004\u0002\t\u0002\u0004\u0003\t\u0003\u0004\u0004",
    "\t\u0004\u0004\u0005\t\u0005\u0004\u0006\t\u0006\u0004\u0007\t\u0007",
    "\u0004\b\t\b\u0004\t\t\t\u0004\n\t\n\u0004\u000b\t\u000b\u0004\f\t\f",
    "\u0004\r\t\r\u0004\u000e\t\u000e\u0004\u000f\t\u000f\u0004\u0010\t\u0010",
    "\u0004\u0011\t\u0011\u0004\u0012\t\u0012\u0004\u0013\t\u0013\u0004\u0014",
    "\t\u0014\u0004\u0015\t\u0015\u0004\u0016\t\u0016\u0004\u0017\t\u0017",
    "\u0004\u0018\t\u0018\u0004\u0019\t\u0019\u0003\u0002\u0003\u0002\u0003",
    "\u0002\u0007\u00026\n\u0002\f\u0002\u000e\u00029\u000b\u0002\u0003\u0002",
    "\u0005\u0002<\n\u0002\u0003\u0002\u0003\u0002\u0003\u0003\u0003\u0003",
    "\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003",
    "\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003",
    "\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003",
    "\u0007\u0003T\n\u0003\f\u0003\u000e\u0003W\u000b\u0003\u0003\u0003\u0003",
    "\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0005\u0003_",
    "\n\u0003\u0003\u0003\u0005\u0003b\n\u0003\u0003\u0003\u0003\u0003\u0005",
    "\u0003f\n\u0003\u0003\u0003\u0005\u0003i\n\u0003\u0003\u0004\u0005\u0004",
    "l\n\u0004\u0003\u0004\u0003\u0004\u0005\u0004p\n\u0004\u0003\u0005\u0003",
    "\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003",
    "\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003",
    "\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003",
    "\u0005\u0003\u0005\u0005\u0005\u0087\n\u0005\u0003\u0005\u0003\u0005",
    "\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005",
    "\u0003\u0005\u0005\u0005\u0092\n\u0005\u0003\u0005\u0003\u0005\u0005",
    "\u0005\u0096\n\u0005\u0003\u0005\u0007\u0005\u0099\n\u0005\f\u0005\u000e",
    "\u0005\u009c\u000b\u0005\u0003\u0006\u0005\u0006\u009f\n\u0006\u0003",
    "\u0006\u0003\u0006\u0003\u0006\u0003\u0006\u0005\u0006\u00a5\n\u0006",
    "\u0005\u0006\u00a7\n\u0006\u0003\u0006\u0005\u0006\u00aa\n\u0006\u0003",
    "\u0006\u0005\u0006\u00ad\n\u0006\u0003\u0007\u0003\u0007\u0005\u0007",
    "\u00b1\n\u0007\u0003\b\u0003\b\u0005\b\u00b5\n\b\u0003\b\u0003\b\u0003",
    "\b\u0003\b\u0005\b\u00bb\n\b\u0003\b\u0003\b\u0003\b\u0003\b\u0003\b",
    "\u0003\b\u0005\b\u00c3\n\b\u0003\t\u0003\t\u0003\t\u0003\t\u0003\t\u0003",
    "\t\u0005\t\u00cb\n\t\u0003\t\u0003\t\u0003\t\u0003\t\u0005\t\u00d1\n",
    "\t\u0003\t\u0003\t\u0003\t\u0005\t\u00d6\n\t\u0005\t\u00d8\n\t\u0003",
    "\n\u0003\n\u0003\n\u0003\u000b\u0003\u000b\u0003\u000b\u0003\f\u0005",
    "\f\u00e1\n\f\u0003\f\u0003\f\u0005\f\u00e5\n\f\u0003\r\u0005\r\u00e8",
    "\n\r\u0003\r\u0003\r\u0003\u000e\u0003\u000e\u0003\u000e\u0005\u000e",
    "\u00ef\n\u000e\u0003\u000f\u0005\u000f\u00f2\n\u000f\u0003\u000f\u0003",
    "\u000f\u0003\u000f\u0003\u000f\u0005\u000f\u00f8\n\u000f\u0003\u000f",
    "\u0005\u000f\u00fb\n\u000f\u0003\u000f\u0005\u000f\u00fe\n\u000f\u0003",
    "\u0010\u0003\u0010\u0003\u0010\u0005\u0010\u0103\n\u0010\u0003\u0011",
    "\u0003\u0011\u0003\u0011\u0007\u0011\u0108\n\u0011\f\u0011\u000e\u0011",
    "\u010b\u000b\u0011\u0003\u0012\u0003\u0012\u0003\u0012\u0003\u0012\u0003",
    "\u0012\u0003\u0012\u0003\u0012\u0005\u0012\u0114\n\u0012\u0003\u0012",
    "\u0005\u0012\u0117\n\u0012\u0003\u0012\u0003\u0012\u0005\u0012\u011b",
    "\n\u0012\u0003\u0012\u0005\u0012\u011e\n\u0012\u0003\u0013\u0003\u0013",
    "\u0005\u0013\u0122\n\u0013\u0003\u0013\u0005\u0013\u0125\n\u0013\u0003",
    "\u0013\u0005\u0013\u0128\n\u0013\u0003\u0014\u0003\u0014\u0003\u0014",
    "\u0003\u0015\u0003\u0015\u0003\u0015\u0003\u0016\u0003\u0016\u0003\u0016",
    "\u0003\u0017\u0005\u0017\u0134\n\u0017\u0003\u0017\u0003\u0017\u0003",
    "\u0017\u0003\u0018\u0003\u0018\u0003\u0019\u0003\u0019\u0003\u0019\u0003",
    "\u0019\u0005\u0019\u013f\n\u0019\u0003\u0019\u0003\u0019\u0003\u0019",
    "\u0005\u0019\u0144\n\u0019\u0003\u0019\u0002\u0003\b\u001a\u0002\u0004",
    "\u0006\b\n\f\u000e\u0010\u0012\u0014\u0016\u0018\u001a\u001c\u001e ",
    "\"$&(*,.0\u0002\u0017\u0003\u0002\u0004\u0005\u0003\u0002\u0006\u0007",
    "\u0003\u0002\n\u000b\u0003\u0002\f\r\u0003\u0002\u0014\u0015\u0003\u0002",
    "\u0010\u0012\u0003\u0002\u0016\u0017\u0003\u0002\u0019\u001e\u0003\u0002",
    "\u001f \u0003\u0002!\"\u0003\u0002#$\u0003\u0002%&\u0003\u0002\'(\u0003",
    "\u0002)*\u0003\u0002+,\u0003\u0002-/\u0003\u000202\u0003\u000234\u0003",
    "\u000256\u0003\u000278\u0004\u0002\u0016\u0016:;\u0002\u0175\u00022",
    "\u0003\u0002\u0002\u0002\u0004h\u0003\u0002\u0002\u0002\u0006k\u0003",
    "\u0002\u0002\u0002\b\u0086\u0003\u0002\u0002\u0002\n\u009e\u0003\u0002",
    "\u0002\u0002\f\u00b0\u0003\u0002\u0002\u0002\u000e\u00c2\u0003\u0002",
    "\u0002\u0002\u0010\u00d7\u0003\u0002\u0002\u0002\u0012\u00d9\u0003\u0002",
    "\u0002\u0002\u0014\u00dc\u0003\u0002\u0002\u0002\u0016\u00e0\u0003\u0002",
    "\u0002\u0002\u0018\u00e7\u0003\u0002\u0002\u0002\u001a\u00eb\u0003\u0002",
    "\u0002\u0002\u001c\u00f1\u0003\u0002\u0002\u0002\u001e\u00ff\u0003\u0002",
    "\u0002\u0002 \u0104\u0003\u0002\u0002\u0002\"\u011d\u0003\u0002\u0002",
    "\u0002$\u011f\u0003\u0002\u0002\u0002&\u0129\u0003\u0002\u0002\u0002",
    "(\u012c\u0003\u0002\u0002\u0002*\u012f\u0003\u0002\u0002\u0002,\u0133",
    "\u0003\u0002\u0002\u0002.\u0138\u0003\u0002\u0002\u00020\u0143\u0003",
    "\u0002\u0002\u000227\u0005\u0004\u0003\u000234\u0007\u0003\u0002\u0002",
    "46\u0005\u0004\u0003\u000253\u0003\u0002\u0002\u000269\u0003\u0002\u0002",
    "\u000275\u0003\u0002\u0002\u000278\u0003\u0002\u0002\u00028;\u0003\u0002",
    "\u0002\u000297\u0003\u0002\u0002\u0002:<\u0007\u0003\u0002\u0002;:\u0003",
    "\u0002\u0002\u0002;<\u0003\u0002\u0002\u0002<=\u0003\u0002\u0002\u0002",
    "=>\u0007\u0002\u0002\u0003>\u0003\u0003\u0002\u0002\u0002?@\t\u0002",
    "\u0002\u0002@A\u00050\u0019\u0002AB\t\u0003\u0002\u0002BC\u0005$\u0013",
    "\u0002Ci\u0003\u0002\u0002\u0002DE\t\u0002\u0002\u0002Ei\u0005$\u0013",
    "\u0002FG\u00050\u0019\u0002GH\t\u0003\u0002\u0002HI\u0005$\u0013\u0002",
    "Ii\u0003\u0002\u0002\u0002Ji\u0005\b\u0005\u0002KL\u00050\u0019\u0002",
    "LM\t\u0003\u0002\u0002MN\u0005\b\u0005\u0002Ni\u0003\u0002\u0002\u0002",
    "OP\u00050\u0019\u0002PQ\t\u0003\u0002\u0002QU\u0007\b\u0002\u0002RT",
    "\u0005\u0006\u0004\u0002SR\u0003\u0002\u0002\u0002TW\u0003\u0002\u0002",
    "\u0002US\u0003\u0002\u0002\u0002UV\u0003\u0002\u0002\u0002VX\u0003\u0002",
    "\u0002\u0002WU\u0003\u0002\u0002\u0002XY\u0007\t\u0002\u0002Yi\u0003",
    "\u0002\u0002\u0002Z[\u00050\u0019\u0002[\\\t\u0004\u0002\u0002\\^\u0005",
    "0\u0019\u0002]_\u0005\u0010\t\u0002^]\u0003\u0002\u0002\u0002^_\u0003",
    "\u0002\u0002\u0002_a\u0003\u0002\u0002\u0002`b\u0005\u0014\u000b\u0002",
    "a`\u0003\u0002\u0002\u0002ab\u0003\u0002\u0002\u0002bi\u0003\u0002\u0002",
    "\u0002ce\t\u0005\u0002\u0002df\u0005\u0014\u000b\u0002ed\u0003\u0002",
    "\u0002\u0002ef\u0003\u0002\u0002\u0002fi\u0003\u0002\u0002\u0002gi\u0007",
    "A\u0002\u0002h?\u0003\u0002\u0002\u0002hD\u0003\u0002\u0002\u0002hF",
    "\u0003\u0002\u0002\u0002hJ\u0003\u0002\u0002\u0002hK\u0003\u0002\u0002",
    "\u0002hO\u0003\u0002\u0002\u0002hZ\u0003\u0002\u0002\u0002hc\u0003\u0002",
    "\u0002\u0002hg\u0003\u0002\u0002\u0002i\u0005\u0003\u0002\u0002\u0002",
    "jl\u0007?\u0002\u0002kj\u0003\u0002\u0002\u0002kl\u0003\u0002\u0002",
    "\u0002lm\u0003\u0002\u0002\u0002mo\u0005\b\u0005\u0002np\u0007\u0003",
    "\u0002\u0002on\u0003\u0002\u0002\u0002op\u0003\u0002\u0002\u0002p\u0007",
    "\u0003\u0002\u0002\u0002qr\b\u0005\u0001\u0002r\u0087\u0005\n\u0006",
    "\u0002s\u0087\u0005\u001c\u000f\u0002t\u0087\u0005\u001e\u0010\u0002",
    "u\u0087\u0005\u0016\f\u0002v\u0087\u0005\u0018\r\u0002w\u0087\u0005",
    "\u001a\u000e\u0002x\u0087\u0005 \u0011\u0002yz\u0005\u0010\t\u0002z",
    "{\u0007\u000e\u0002\u0002{|\u0005\b\u0005\t|\u0087\u0003\u0002\u0002",
    "\u0002}~\u0007B\u0002\u0002~\u007f\u0007\u000f\u0002\u0002\u007f\u0087",
    "\u0005\b\u0005\b\u0080\u0081\u0007>\u0002\u0002\u0081\u0082\u0007\u0013",
    "\u0002\u0002\u0082\u0087\u0007>\u0002\u0002\u0083\u0084\t\u0006\u0002",
    "\u0002\u0084\u0087\u0005\b\u0005\u0004\u0085\u0087\u00050\u0019\u0002",
    "\u0086q\u0003\u0002\u0002\u0002\u0086s\u0003\u0002\u0002\u0002\u0086",
    "t\u0003\u0002\u0002\u0002\u0086u\u0003\u0002\u0002\u0002\u0086v\u0003",
    "\u0002\u0002\u0002\u0086w\u0003\u0002\u0002\u0002\u0086x\u0003\u0002",
    "\u0002\u0002\u0086y\u0003\u0002\u0002\u0002\u0086}\u0003\u0002\u0002",
    "\u0002\u0086\u0080\u0003\u0002\u0002\u0002\u0086\u0083\u0003\u0002\u0002",
    "\u0002\u0086\u0085\u0003\u0002\u0002\u0002\u0087\u009a\u0003\u0002\u0002",
    "\u0002\u0088\u0089\f\u0007\u0002\u0002\u0089\u008a\t\u0007\u0002\u0002",
    "\u008a\u0099\u0005\b\u0005\b\u008b\u008c\f\u0005\u0002\u0002\u008c\u008d",
    "\t\u0006\u0002\u0002\u008d\u0099\u0005\b\u0005\u0006\u008e\u008f\f\n",
    "\u0002\u0002\u008f\u0091\u0007\b\u0002\u0002\u0090\u0092\u0005\b\u0005",
    "\u0002\u0091\u0090\u0003\u0002\u0002\u0002\u0091\u0092\u0003\u0002\u0002",
    "\u0002\u0092\u0093\u0003\u0002\u0002\u0002\u0093\u0095\u0007\u000e\u0002",
    "\u0002\u0094\u0096\u0005\b\u0005\u0002\u0095\u0094\u0003\u0002\u0002",
    "\u0002\u0095\u0096\u0003\u0002\u0002\u0002\u0096\u0097\u0003\u0002\u0002",
    "\u0002\u0097\u0099\u0007\t\u0002\u0002\u0098\u0088\u0003\u0002\u0002",
    "\u0002\u0098\u008b\u0003\u0002\u0002\u0002\u0098\u008e\u0003\u0002\u0002",
    "\u0002\u0099\u009c\u0003\u0002\u0002\u0002\u009a\u0098\u0003\u0002\u0002",
    "\u0002\u009a\u009b\u0003\u0002\u0002\u0002\u009b\t\u0003\u0002\u0002",
    "\u0002\u009c\u009a\u0003\u0002\u0002\u0002\u009d\u009f\u00050\u0019",
    "\u0002\u009e\u009d\u0003\u0002\u0002\u0002\u009e\u009f\u0003\u0002\u0002",
    "\u0002\u009f\u00a0\u0003\u0002\u0002\u0002\u00a0\u00a1\t\b\u0002\u0002",
    "\u00a1\u00a6\u0005\f\u0007\u0002\u00a2\u00a4\u0007\u0018\u0002\u0002",
    "\u00a3\u00a5\u00050\u0019\u0002\u00a4\u00a3\u0003\u0002\u0002\u0002",
    "\u00a4\u00a5\u0003\u0002\u0002\u0002\u00a5\u00a7\u0003\u0002\u0002\u0002",
    "\u00a6\u00a2\u0003\u0002\u0002\u0002\u00a6\u00a7\u0003\u0002\u0002\u0002",
    "\u00a7\u00a9\u0003\u0002\u0002\u0002\u00a8\u00aa\u0005\u000e\b\u0002",
    "\u00a9\u00a8\u0003\u0002\u0002\u0002\u00a9\u00aa\u0003\u0002\u0002\u0002",
    "\u00aa\u00ac\u0003\u0002\u0002\u0002\u00ab\u00ad\u0005\u0012\n\u0002",
    "\u00ac\u00ab\u0003\u0002\u0002\u0002\u00ac\u00ad\u0003\u0002\u0002\u0002",
    "\u00ad\u000b\u0003\u0002\u0002\u0002\u00ae\u00b1\u00050\u0019\u0002",
    "\u00af\u00b1\u0007\u0012\u0002\u0002\u00b0\u00ae\u0003\u0002\u0002\u0002",
    "\u00b0\u00af\u0003\u0002\u0002\u0002\u00b1\r\u0003\u0002\u0002\u0002",
    "\u00b2\u00b4\t\t\u0002\u0002\u00b3\u00b5\u00050\u0019\u0002\u00b4\u00b3",
    "\u0003\u0002\u0002\u0002\u00b4\u00b5\u0003\u0002\u0002\u0002\u00b5\u00c3",
    "\u0003\u0002\u0002\u0002\u00b6\u00b7\t\n\u0002\u0002\u00b7\u00ba\u0005",
    "0\u0019\u0002\u00b8\u00b9\t\u000b\u0002\u0002\u00b9\u00bb\u00050\u0019",
    "\u0002\u00ba\u00b8\u0003\u0002\u0002\u0002\u00ba\u00bb\u0003\u0002\u0002",
    "\u0002\u00bb\u00c3\u0003\u0002\u0002\u0002\u00bc\u00bd\t\u000b\u0002",
    "\u0002\u00bd\u00be\u00050\u0019\u0002\u00be\u00bf\t\n\u0002\u0002\u00bf",
    "\u00c0\u00050\u0019\u0002\u00c0\u00c3\u0003\u0002\u0002\u0002\u00c1",
    "\u00c3\u0005\u0010\t\u0002\u00c2\u00b2\u0003\u0002\u0002\u0002\u00c2",
    "\u00b6\u0003\u0002\u0002\u0002\u00c2\u00bc\u0003\u0002\u0002\u0002\u00c2",
    "\u00c1\u0003\u0002\u0002\u0002\u00c3\u000f\u0003\u0002\u0002\u0002\u00c4",
    "\u00c5\t\f\u0002\u0002\u00c5\u00d8\u00050\u0019\u0002\u00c6\u00c7\t",
    "\r\u0002\u0002\u00c7\u00ca\u00050\u0019\u0002\u00c8\u00c9\t\u000e\u0002",
    "\u0002\u00c9\u00cb\u00050\u0019\u0002\u00ca\u00c8\u0003\u0002\u0002",
    "\u0002\u00ca\u00cb\u0003\u0002\u0002\u0002\u00cb\u00d8\u0003\u0002\u0002",
    "\u0002\u00cc\u00cd\t\u000e\u0002\u0002\u00cd\u00d0\u00050\u0019\u0002",
    "\u00ce\u00cf\t\r\u0002\u0002\u00cf\u00d1\u00050\u0019\u0002\u00d0\u00ce",
    "\u0003\u0002\u0002\u0002\u00d0\u00d1\u0003\u0002\u0002\u0002\u00d1\u00d8",
    "\u0003\u0002\u0002\u0002\u00d2\u00d3\t\u000f\u0002\u0002\u00d3\u00d5",
    "\u00050\u0019\u0002\u00d4\u00d6\t\u0006\u0002\u0002\u00d5\u00d4\u0003",
    "\u0002\u0002\u0002\u00d5\u00d6\u0003\u0002\u0002\u0002\u00d6\u00d8\u0003",
    "\u0002\u0002\u0002\u00d7\u00c4\u0003\u0002\u0002\u0002\u00d7\u00c6\u0003",
    "\u0002\u0002\u0002\u00d7\u00cc\u0003\u0002\u0002\u0002\u00d7\u00d2\u0003",
    "\u0002\u0002\u0002\u00d8\u0011\u0003\u0002\u0002\u0002\u00d9\u00da\t",
    "\u0010\u0002\u0002\u00da\u00db\u00050\u0019\u0002\u00db\u0013\u0003",
    "\u0002\u0002\u0002\u00dc\u00dd\t\u0006\u0002\u0002\u00dd\u00de\u0005",
    "\b\u0005\u0002\u00de\u0015\u0003\u0002\u0002\u0002\u00df\u00e1\u0005",
    "0\u0019\u0002\u00e0\u00df\u0003\u0002\u0002\u0002\u00e0\u00e1\u0003",
    "\u0002\u0002\u0002\u00e1\u00e2\u0003\u0002\u0002\u0002\u00e2\u00e4\t",
    "\u0011\u0002\u0002\u00e3\u00e5\u0005\u0012\n\u0002\u00e4\u00e3\u0003",
    "\u0002\u0002\u0002\u00e4\u00e5\u0003\u0002\u0002\u0002\u00e5\u0017\u0003",
    "\u0002\u0002\u0002\u00e6\u00e8\u00050\u0019\u0002\u00e7\u00e6\u0003",
    "\u0002\u0002\u0002\u00e7\u00e8\u0003\u0002\u0002\u0002\u00e8\u00e9\u0003",
    "\u0002\u0002\u0002\u00e9\u00ea\t\u0012\u0002\u0002\u00ea\u0019\u0003",
    "\u0002\u0002\u0002\u00eb\u00ec\u00050\u0019\u0002\u00ec\u00ee\t\u0013",
    "\u0002\u0002\u00ed\u00ef\u0005\u0012\n\u0002\u00ee\u00ed\u0003\u0002",
    "\u0002\u0002\u00ee\u00ef\u0003\u0002\u0002\u0002\u00ef\u001b\u0003\u0002",
    "\u0002\u0002\u00f0\u00f2\u00050\u0019\u0002\u00f1\u00f0\u0003\u0002",
    "\u0002\u0002\u00f1\u00f2\u0003\u0002\u0002\u0002\u00f2\u00f3\u0003\u0002",
    "\u0002\u0002\u00f3\u00f4\t\n\u0002\u0002\u00f4\u00f7\u00050\u0019\u0002",
    "\u00f5\u00f6\t\u0013\u0002\u0002\u00f6\u00f8\u00050\u0019\u0002\u00f7",
    "\u00f5\u0003\u0002\u0002\u0002\u00f7\u00f8\u0003\u0002\u0002\u0002\u00f8",
    "\u00fa\u0003\u0002\u0002\u0002\u00f9\u00fb\u0005\u0010\t\u0002\u00fa",
    "\u00f9\u0003\u0002\u0002\u0002\u00fa\u00fb\u0003\u0002\u0002\u0002\u00fb",
    "\u00fd\u0003\u0002\u0002\u0002\u00fc\u00fe\u0005\u0012\n\u0002\u00fd",
    "\u00fc\u0003\u0002\u0002\u0002\u00fd\u00fe\u0003\u0002\u0002\u0002\u00fe",
    "\u001d\u0003\u0002\u0002\u0002\u00ff\u0100\t\u0004\u0002\u0002\u0100",
    "\u0102\u00050\u0019\u0002\u0101\u0103\u0005\u0010\t\u0002\u0102\u0101",
    "\u0003\u0002\u0002\u0002\u0102\u0103\u0003\u0002\u0002\u0002\u0103\u001f",
    "\u0003\u0002\u0002\u0002\u0104\u0105\t\u0014\u0002\u0002\u0105\u0109",
    "\u00050\u0019\u0002\u0106\u0108\u0005\"\u0012\u0002\u0107\u0106\u0003",
    "\u0002\u0002\u0002\u0108\u010b\u0003\u0002\u0002\u0002\u0109\u0107\u0003",
    "\u0002\u0002\u0002\u0109\u010a\u0003\u0002\u0002\u0002\u010a!\u0003",
    "\u0002\u0002\u0002\u010b\u0109\u0003\u0002\u0002\u0002\u010c\u010d\t",
    "\u0015\u0002\u0002\u010d\u011e\u00050\u0019\u0002\u010e\u010f\t\u000b",
    "\u0002\u0002\u010f\u011e\u00050\u0019\u0002\u0110\u011e\t\u0010\u0002",
    "\u0002\u0111\u0116\u0007\b\u0002\u0002\u0112\u0114\u00050\u0019\u0002",
    "\u0113\u0112\u0003\u0002\u0002\u0002\u0113\u0114\u0003\u0002\u0002\u0002",
    "\u0114\u0115\u0003\u0002\u0002\u0002\u0115\u0117\t\b\u0002\u0002\u0116",
    "\u0113\u0003\u0002\u0002\u0002\u0116\u0117\u0003\u0002\u0002\u0002\u0117",
    "\u011a\u0003\u0002\u0002\u0002\u0118\u0119\t\u0006\u0002\u0002\u0119",
    "\u011b\u00050\u0019\u0002\u011a\u0118\u0003\u0002\u0002\u0002\u011a",
    "\u011b\u0003\u0002\u0002\u0002\u011b\u011c\u0003\u0002\u0002\u0002\u011c",
    "\u011e\u0007\t\u0002\u0002\u011d\u010c\u0003\u0002\u0002\u0002\u011d",
    "\u010e\u0003\u0002\u0002\u0002\u011d\u0110\u0003\u0002\u0002\u0002\u011d",
    "\u0111\u0003\u0002\u0002\u0002\u011e#\u0003\u0002\u0002\u0002\u011f",
    "\u0121\u0005(\u0015\u0002\u0120\u0122\u0005*\u0016\u0002\u0121\u0120",
    "\u0003\u0002\u0002\u0002\u0121\u0122\u0003\u0002\u0002\u0002\u0122\u0124",
    "\u0003\u0002\u0002\u0002\u0123\u0125\u0005,\u0017\u0002\u0124\u0123",
    "\u0003\u0002\u0002\u0002\u0124\u0125\u0003\u0002\u0002\u0002\u0125\u0127",
    "\u0003\u0002\u0002\u0002\u0126\u0128\u0005.\u0018\u0002\u0127\u0126",
    "\u0003\u0002\u0002\u0002\u0127\u0128\u0003\u0002\u0002\u0002\u0128%",
    "\u0003\u0002\u0002\u0002\u0129\u012a\u00050\u0019\u0002\u012a\u012b",
    "\t\u0003\u0002\u0002\u012b\'\u0003\u0002\u0002\u0002\u012c\u012d\u0005",
    "0\u0019\u0002\u012d\u012e\u0007\'\u0002\u0002\u012e)\u0003\u0002\u0002",
    "\u0002\u012f\u0130\u00050\u0019\u0002\u0130\u0131\u0007\u0016\u0002",
    "\u0002\u0131+\u0003\u0002\u0002\u0002\u0132\u0134\t\u0006\u0002\u0002",
    "\u0133\u0132\u0003\u0002\u0002\u0002\u0133\u0134\u0003\u0002\u0002\u0002",
    "\u0134\u0135\u0003\u0002\u0002\u0002\u0135\u0136\u00079\u0002\u0002",
    "\u0136\u0137\u00050\u0019\u0002\u0137-\u0003\u0002\u0002\u0002\u0138",
    "\u0139\t\u0016\u0002\u0002\u0139/\u0003\u0002\u0002\u0002\u013a\u0144",
    "\u0007>\u0002\u0002\u013b\u0144\u0007B\u0002\u0002\u013c\u013e\u0007",
    "<\u0002\u0002\u013d\u013f\u0007?\u0002\u0002\u013e\u013d\u0003\u0002",
    "\u0002\u0002\u013e\u013f\u0003\u0002\u0002\u0002\u013f\u0140\u0003\u0002",
    "\u0002\u0002\u0140\u0141\u0005\b\u0005\u0002\u0141\u0142\u0007=\u0002",
    "\u0002\u0142\u0144\u0003\u0002\u0002\u0002\u0143\u013a\u0003\u0002\u0002",
    "\u0002\u0143\u013b\u0003\u0002\u0002\u0002\u0143\u013c\u0003\u0002\u0002",
    "\u0002\u01441\u0003\u0002\u0002\u000217;U^aehko\u0086\u0091\u0095\u0098",
    "\u009a\u009e\u00a4\u00a6\u00a9\u00ac\u00b0\u00b4\u00ba\u00c2\u00ca\u00d0",
    "\u00d5\u00d7\u00e0\u00e4\u00e7\u00ee\u00f1\u00f7\u00fa\u00fd\u0102\u0109",
    "\u0113\u0116\u011a\u011d\u0121\u0124\u0127\u0133\u013e\u0143"].join("");


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.PredictionContextCache();

export default class R2Parser extends antlr4.Parser {

    static grammarFileName = "R2.g4";
    static literalNames = [ null, "';'", "'an:'", "'AN:'", "'x'", "'X'", 
                            "'['", "']'", "'e'", "'E'", "'i'", "'I'", "':'", 
                            "':='", "'*'", "'/'", "'%'", "'--'", "'+'", 
                            "'-'", "'d'", "'D'", "'!'", "'k'", "'K'", "'kl'", 
                            "'KL'", "'adv'", "'dis'", "'s'", "'S'", "'f'", 
                            "'F'", "'tr'", "'TR'", "'t'", "'T'", "'r'", 
                            "'R'", "'tn'", "'TN'", "'h'", "'H'", "'dF'", 
                            "'df'", "'DF'", "'dC'", "'dc'", "'DC'", "'w'", 
                            "'W'", "'p'", "'P'", "'c'", "'C'", "'rr'", "'a'", 
                            "'n'", "'('", "')'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, "INT", "STRING", "WS", 
                             "FLAG", "VAR" ];
    static ruleNames = [ "commandElement", "statement", "batchElement", 
                         "expression", "genericRoll", "dieFacetsTerm", "genericRollSuffix", 
                         "targetNumberAndRaiseStep", "hitsStep", "additiveModifier", 
                         "fudgeRoll", "carcosaRoll", "wegD6Roll", "savageWorldsRoll", 
                         "savageWorldsExtrasRoll", "swordWorldPowerRoll", 
                         "swordWorldPowerRollModifier", "anarchyRoll", "anMultiplier", 
                         "anRiskDice", "anNormalDice", "anRiskReduction", 
                         "anDifficulty", "term" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = R2Parser.ruleNames;
        this.literalNames = R2Parser.literalNames;
        this.symbolicNames = R2Parser.symbolicNames;
    }

    get atn() {
        return atn;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 3:
    	    		return this.expression_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    expression_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 5);
    		case 1:
    			return this.precpred(this._ctx, 3);
    		case 2:
    			return this.precpred(this._ctx, 8);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };



	commandElement() {
	    let localctx = new CommandElementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, R2Parser.RULE_commandElement);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 48;
	        this.statement();
	        this.state = 53;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,0,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                this.state = 49;
	                this.match(R2Parser.T__0);
	                this.state = 50;
	                this.statement(); 
	            }
	            this.state = 55;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,0,this._ctx);
	        }

	        this.state = 57;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===R2Parser.T__0) {
	            this.state = 56;
	            this.match(R2Parser.T__0);
	        }

	        this.state = 59;
	        this.match(R2Parser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	statement() {
	    let localctx = new StatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, R2Parser.RULE_statement);
	    var _la = 0; // Token type
	    try {
	        this.state = 102;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,6,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new AnarchyRollTimesStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 61;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__1 || _la===R2Parser.T__2)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 62;
	            localctx.n = this.term();
	            this.state = 63;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__3 || _la===R2Parser.T__4)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 64;
	            localctx.e = this.anarchyRoll();
	            break;

	        case 2:
	            localctx = new AnarchyRollStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 66;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__1 || _la===R2Parser.T__2)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 67;
	            localctx.e = this.anarchyRoll();
	            break;

	        case 3:
	            localctx = new AnarchyRollTimesStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 68;
	            localctx.n = this.term();
	            this.state = 69;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__3 || _la===R2Parser.T__4)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 70;
	            localctx.e = this.anarchyRoll();
	            break;

	        case 4:
	            localctx = new RollOnceStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 72;
	            localctx.e = this.expression(0);
	            break;

	        case 5:
	            localctx = new RollTimesStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 5);
	            this.state = 73;
	            localctx.n = this.term();
	            this.state = 74;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__3 || _la===R2Parser.T__4)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 75;
	            localctx.e = this.expression(0);
	            break;

	        case 6:
	            localctx = new RollBatchTimesStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 6);
	            this.state = 77;
	            localctx.n = this.term();
	            this.state = 78;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__3 || _la===R2Parser.T__4)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 79;
	            this.match(R2Parser.T__5);
	            this.state = 83;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            while((((_la) & ~0x1f) == 0 && ((1 << _la) & ((1 << R2Parser.T__7) | (1 << R2Parser.T__8) | (1 << R2Parser.T__17) | (1 << R2Parser.T__18) | (1 << R2Parser.T__19) | (1 << R2Parser.T__20) | (1 << R2Parser.T__28) | (1 << R2Parser.T__29))) !== 0) || ((((_la - 33)) & ~0x1f) == 0 && ((1 << (_la - 33)) & ((1 << (R2Parser.T__32 - 33)) | (1 << (R2Parser.T__33 - 33)) | (1 << (R2Parser.T__34 - 33)) | (1 << (R2Parser.T__35 - 33)) | (1 << (R2Parser.T__36 - 33)) | (1 << (R2Parser.T__37 - 33)) | (1 << (R2Parser.T__38 - 33)) | (1 << (R2Parser.T__39 - 33)) | (1 << (R2Parser.T__42 - 33)) | (1 << (R2Parser.T__43 - 33)) | (1 << (R2Parser.T__44 - 33)) | (1 << (R2Parser.T__45 - 33)) | (1 << (R2Parser.T__46 - 33)) | (1 << (R2Parser.T__47 - 33)) | (1 << (R2Parser.T__50 - 33)) | (1 << (R2Parser.T__51 - 33)) | (1 << (R2Parser.T__57 - 33)) | (1 << (R2Parser.INT - 33)) | (1 << (R2Parser.STRING - 33)) | (1 << (R2Parser.VAR - 33)))) !== 0)) {
	                this.state = 80;
	                this.batchElement();
	                this.state = 85;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	            }
	            this.state = 86;
	            this.match(R2Parser.T__6);
	            break;

	        case 7:
	            localctx = new RollSavageWorldsExtraStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 7);
	            this.state = 88;
	            localctx.n = this.term();
	            this.state = 89;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__7 || _la===R2Parser.T__8)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 90;
	            localctx.t1 = this.term();
	            this.state = 92;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(((((_la - 33)) & ~0x1f) == 0 && ((1 << (_la - 33)) & ((1 << (R2Parser.T__32 - 33)) | (1 << (R2Parser.T__33 - 33)) | (1 << (R2Parser.T__34 - 33)) | (1 << (R2Parser.T__35 - 33)) | (1 << (R2Parser.T__36 - 33)) | (1 << (R2Parser.T__37 - 33)) | (1 << (R2Parser.T__38 - 33)) | (1 << (R2Parser.T__39 - 33)))) !== 0)) {
	                this.state = 91;
	                this.targetNumberAndRaiseStep();
	            }

	            this.state = 95;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===R2Parser.T__17 || _la===R2Parser.T__18) {
	                this.state = 94;
	                this.additiveModifier();
	            }

	            break;

	        case 8:
	            localctx = new IronSwornRollStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 8);
	            this.state = 97;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__9 || _la===R2Parser.T__10)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 99;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===R2Parser.T__17 || _la===R2Parser.T__18) {
	                this.state = 98;
	                this.additiveModifier();
	            }

	            break;

	        case 9:
	            localctx = new FlagStmtContext(this, localctx);
	            this.enterOuterAlt(localctx, 9);
	            this.state = 101;
	            localctx.flag = this.match(R2Parser.FLAG);
	            break;

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	batchElement() {
	    let localctx = new BatchElementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, R2Parser.RULE_batchElement);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 105;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===R2Parser.STRING) {
	            this.state = 104;
	            localctx.comment = this.match(R2Parser.STRING);
	        }

	        this.state = 107;
	        localctx.e = this.expression(0);
	        this.state = 109;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===R2Parser.T__0) {
	            this.state = 108;
	            this.match(R2Parser.T__0);
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}

	expression(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new ExpressionContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 6;
	    this.enterRecursionRule(localctx, 6, R2Parser.RULE_expression, _p);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 132;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,9,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new GenericRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;

	            this.state = 112;
	            this.genericRoll();
	            break;

	        case 2:
	            localctx = new SavageWorldsRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 113;
	            this.savageWorldsRoll();
	            break;

	        case 3:
	            localctx = new SavageWorldsExtrasRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 114;
	            this.savageWorldsExtrasRoll();
	            break;

	        case 4:
	            localctx = new FudgeRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 115;
	            this.fudgeRoll();
	            break;

	        case 5:
	            localctx = new CarcosaRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 116;
	            this.carcosaRoll();
	            break;

	        case 6:
	            localctx = new WegD6RollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 117;
	            this.wegD6Roll();
	            break;

	        case 7:
	            localctx = new SwordWorldPowerRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 118;
	            this.swordWorldPowerRoll();
	            break;

	        case 8:
	            localctx = new TargetNumberAndRaiseStepExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 119;
	            this.targetNumberAndRaiseStep();
	            this.state = 120;
	            this.match(R2Parser.T__11);
	            this.state = 121;
	            localctx.e1 = this.expression(7);
	            break;

	        case 9:
	            localctx = new AssignExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 123;
	            localctx.v = this.match(R2Parser.VAR);
	            this.state = 124;
	            this.match(R2Parser.T__12);
	            this.state = 125;
	            localctx.e1 = this.expression(6);
	            break;

	        case 10:
	            localctx = new GygaxRangeRollExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 126;
	            localctx.g0 = this.match(R2Parser.INT);
	            this.state = 127;
	            this.match(R2Parser.T__16);
	            this.state = 128;
	            localctx.g1 = this.match(R2Parser.INT);
	            break;

	        case 11:
	            localctx = new PrefixExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 129;
	            localctx.op = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__17 || _la===R2Parser.T__18)) {
	                localctx.op = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 130;
	            localctx.e1 = this.expression(2);
	            break;

	        case 12:
	            localctx = new TermExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 131;
	            localctx.t = this.term();
	            break;

	        }
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 152;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,13,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                this.state = 150;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,12,this._ctx);
	                switch(la_) {
	                case 1:
	                    localctx = new InfixExpr1Context(this, new ExpressionContext(this, _parentctx, _parentState));
	                    localctx.e1 = _prevctx;
	                    this.pushNewRecursionContext(localctx, _startState, R2Parser.RULE_expression);
	                    this.state = 134;
	                    if (!( this.precpred(this._ctx, 5))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 5)");
	                    }
	                    this.state = 135;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!((((_la) & ~0x1f) == 0 && ((1 << _la) & ((1 << R2Parser.T__13) | (1 << R2Parser.T__14) | (1 << R2Parser.T__15))) !== 0))) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 136;
	                    localctx.e2 = this.expression(6);
	                    break;

	                case 2:
	                    localctx = new InfixExpr2Context(this, new ExpressionContext(this, _parentctx, _parentState));
	                    localctx.e1 = _prevctx;
	                    this.pushNewRecursionContext(localctx, _startState, R2Parser.RULE_expression);
	                    this.state = 137;
	                    if (!( this.precpred(this._ctx, 3))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 3)");
	                    }
	                    this.state = 138;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!(_la===R2Parser.T__17 || _la===R2Parser.T__18)) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 139;
	                    localctx.e2 = this.expression(4);
	                    break;

	                case 3:
	                    localctx = new BoundedExprContext(this, new ExpressionContext(this, _parentctx, _parentState));
	                    localctx.e1 = _prevctx;
	                    this.pushNewRecursionContext(localctx, _startState, R2Parser.RULE_expression);
	                    this.state = 140;
	                    if (!( this.precpred(this._ctx, 8))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 8)");
	                    }
	                    this.state = 141;
	                    this.match(R2Parser.T__5);
	                    this.state = 143;
	                    this._errHandler.sync(this);
	                    _la = this._input.LA(1);
	                    if((((_la) & ~0x1f) == 0 && ((1 << _la) & ((1 << R2Parser.T__7) | (1 << R2Parser.T__8) | (1 << R2Parser.T__17) | (1 << R2Parser.T__18) | (1 << R2Parser.T__19) | (1 << R2Parser.T__20) | (1 << R2Parser.T__28) | (1 << R2Parser.T__29))) !== 0) || ((((_la - 33)) & ~0x1f) == 0 && ((1 << (_la - 33)) & ((1 << (R2Parser.T__32 - 33)) | (1 << (R2Parser.T__33 - 33)) | (1 << (R2Parser.T__34 - 33)) | (1 << (R2Parser.T__35 - 33)) | (1 << (R2Parser.T__36 - 33)) | (1 << (R2Parser.T__37 - 33)) | (1 << (R2Parser.T__38 - 33)) | (1 << (R2Parser.T__39 - 33)) | (1 << (R2Parser.T__42 - 33)) | (1 << (R2Parser.T__43 - 33)) | (1 << (R2Parser.T__44 - 33)) | (1 << (R2Parser.T__45 - 33)) | (1 << (R2Parser.T__46 - 33)) | (1 << (R2Parser.T__47 - 33)) | (1 << (R2Parser.T__50 - 33)) | (1 << (R2Parser.T__51 - 33)) | (1 << (R2Parser.T__57 - 33)) | (1 << (R2Parser.INT - 33)) | (1 << (R2Parser.VAR - 33)))) !== 0)) {
	                        this.state = 142;
	                        localctx.e2 = this.expression(0);
	                    }

	                    this.state = 145;
	                    this.match(R2Parser.T__11);
	                    this.state = 147;
	                    this._errHandler.sync(this);
	                    _la = this._input.LA(1);
	                    if((((_la) & ~0x1f) == 0 && ((1 << _la) & ((1 << R2Parser.T__7) | (1 << R2Parser.T__8) | (1 << R2Parser.T__17) | (1 << R2Parser.T__18) | (1 << R2Parser.T__19) | (1 << R2Parser.T__20) | (1 << R2Parser.T__28) | (1 << R2Parser.T__29))) !== 0) || ((((_la - 33)) & ~0x1f) == 0 && ((1 << (_la - 33)) & ((1 << (R2Parser.T__32 - 33)) | (1 << (R2Parser.T__33 - 33)) | (1 << (R2Parser.T__34 - 33)) | (1 << (R2Parser.T__35 - 33)) | (1 << (R2Parser.T__36 - 33)) | (1 << (R2Parser.T__37 - 33)) | (1 << (R2Parser.T__38 - 33)) | (1 << (R2Parser.T__39 - 33)) | (1 << (R2Parser.T__42 - 33)) | (1 << (R2Parser.T__43 - 33)) | (1 << (R2Parser.T__44 - 33)) | (1 << (R2Parser.T__45 - 33)) | (1 << (R2Parser.T__46 - 33)) | (1 << (R2Parser.T__47 - 33)) | (1 << (R2Parser.T__50 - 33)) | (1 << (R2Parser.T__51 - 33)) | (1 << (R2Parser.T__57 - 33)) | (1 << (R2Parser.INT - 33)) | (1 << (R2Parser.VAR - 33)))) !== 0)) {
	                        this.state = 146;
	                        localctx.e3 = this.expression(0);
	                    }

	                    this.state = 149;
	                    this.match(R2Parser.T__6);
	                    break;

	                } 
	            }
	            this.state = 154;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,13,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}


	genericRoll() {
	    let localctx = new GenericRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, R2Parser.RULE_genericRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 156;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	            this.state = 155;
	            localctx.t1 = this.term();
	        }

	        this.state = 158;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__19 || _la===R2Parser.T__20)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }

	        this.state = 159;
	        localctx.t2 = this.dieFacetsTerm();
	        this.state = 164;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,16,this._ctx);
	        if(la_===1) {
	            this.state = 160;
	            localctx.excl = this.match(R2Parser.T__21);
	            this.state = 162;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,15,this._ctx);
	            if(la_===1) {
	                this.state = 161;
	                localctx.et = this.term();

	            }

	        }
	        this.state = 167;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,17,this._ctx);
	        if(la_===1) {
	            this.state = 166;
	            this.genericRollSuffix();

	        }
	        this.state = 170;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,18,this._ctx);
	        if(la_===1) {
	            this.state = 169;
	            this.hitsStep();

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	dieFacetsTerm() {
	    let localctx = new DieFacetsTermContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, R2Parser.RULE_dieFacetsTerm);
	    try {
	        this.state = 174;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case R2Parser.T__57:
	        case R2Parser.INT:
	        case R2Parser.VAR:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 172;
	            this.term();
	            break;
	        case R2Parser.T__15:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 173;
	            this.match(R2Parser.T__15);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	genericRollSuffix() {
	    let localctx = new GenericRollSuffixContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, R2Parser.RULE_genericRollSuffix);
	    var _la = 0; // Token type
	    try {
	        this.state = 192;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case R2Parser.T__22:
	        case R2Parser.T__23:
	        case R2Parser.T__24:
	        case R2Parser.T__25:
	        case R2Parser.T__26:
	        case R2Parser.T__27:
	            localctx = new RollAndKeepSuffixContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 176;
	            localctx.op = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!((((_la) & ~0x1f) == 0 && ((1 << _la) & ((1 << R2Parser.T__22) | (1 << R2Parser.T__23) | (1 << R2Parser.T__24) | (1 << R2Parser.T__25) | (1 << R2Parser.T__26) | (1 << R2Parser.T__27))) !== 0))) {
	                localctx.op = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 178;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,20,this._ctx);
	            if(la_===1) {
	                this.state = 177;
	                localctx.n = this.term();

	            }
	            break;
	        case R2Parser.T__28:
	        case R2Parser.T__29:
	            localctx = new SuccessOrFailSuffix1Context(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 180;
	            localctx.sop = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__28 || _la===R2Parser.T__29)) {
	                localctx.sop = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 181;
	            localctx.sn = this.term();
	            this.state = 184;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,21,this._ctx);
	            if(la_===1) {
	                this.state = 182;
	                localctx.fop = this._input.LT(1);
	                _la = this._input.LA(1);
	                if(!(_la===R2Parser.T__30 || _la===R2Parser.T__31)) {
	                    localctx.fop = this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 183;
	                localctx.fn = this.term();

	            }
	            break;
	        case R2Parser.T__30:
	        case R2Parser.T__31:
	            localctx = new SuccessOrFailSuffix2Context(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 186;
	            localctx.fop = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__30 || _la===R2Parser.T__31)) {
	                localctx.fop = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 187;
	            localctx.fn = this.term();
	            this.state = 188;
	            localctx.sop = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__28 || _la===R2Parser.T__29)) {
	                localctx.sop = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 189;
	            localctx.sn = this.term();
	            break;
	        case R2Parser.T__32:
	        case R2Parser.T__33:
	        case R2Parser.T__34:
	        case R2Parser.T__35:
	        case R2Parser.T__36:
	        case R2Parser.T__37:
	        case R2Parser.T__38:
	        case R2Parser.T__39:
	            localctx = new TargetNumberAndRaiseStepSuffixContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 191;
	            this.targetNumberAndRaiseStep();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	targetNumberAndRaiseStep() {
	    let localctx = new TargetNumberAndRaiseStepContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, R2Parser.RULE_targetNumberAndRaiseStep);
	    var _la = 0; // Token type
	    try {
	        this.state = 213;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case R2Parser.T__32:
	        case R2Parser.T__33:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 194;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__32 || _la===R2Parser.T__33)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 195;
	            localctx.tnr = this.term();
	            break;
	        case R2Parser.T__34:
	        case R2Parser.T__35:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 196;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__34 || _la===R2Parser.T__35)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 197;
	            localctx.tt = this.term();
	            this.state = 200;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,23,this._ctx);
	            if(la_===1) {
	                this.state = 198;
	                _la = this._input.LA(1);
	                if(!(_la===R2Parser.T__36 || _la===R2Parser.T__37)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 199;
	                localctx.tr = this.term();

	            }
	            break;
	        case R2Parser.T__36:
	        case R2Parser.T__37:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 202;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__36 || _la===R2Parser.T__37)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 203;
	            localctx.tr = this.term();
	            this.state = 206;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,24,this._ctx);
	            if(la_===1) {
	                this.state = 204;
	                _la = this._input.LA(1);
	                if(!(_la===R2Parser.T__34 || _la===R2Parser.T__35)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 205;
	                localctx.tt = this.term();

	            }
	            break;
	        case R2Parser.T__38:
	        case R2Parser.T__39:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 208;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__38 || _la===R2Parser.T__39)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 209;
	            localctx.tgtn = this.term();
	            this.state = 211;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,25,this._ctx);
	            if(la_===1) {
	                this.state = 210;
	                _la = this._input.LA(1);
	                if(!(_la===R2Parser.T__17 || _la===R2Parser.T__18)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }

	            }
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	hitsStep() {
	    let localctx = new HitsStepContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, R2Parser.RULE_hitsStep);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 215;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__40 || _la===R2Parser.T__41)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 216;
	        localctx.hn = this.term();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	additiveModifier() {
	    let localctx = new AdditiveModifierContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, R2Parser.RULE_additiveModifier);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 218;
	        localctx.op = this._input.LT(1);
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__17 || _la===R2Parser.T__18)) {
	            localctx.op = this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 219;
	        localctx.em = this.expression(0);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	fudgeRoll() {
	    let localctx = new FudgeRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, R2Parser.RULE_fudgeRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 222;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	            this.state = 221;
	            localctx.t = this.term();
	        }

	        this.state = 224;
	        _la = this._input.LA(1);
	        if(!(((((_la - 43)) & ~0x1f) == 0 && ((1 << (_la - 43)) & ((1 << (R2Parser.T__42 - 43)) | (1 << (R2Parser.T__43 - 43)) | (1 << (R2Parser.T__44 - 43)))) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 226;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,28,this._ctx);
	        if(la_===1) {
	            this.state = 225;
	            this.hitsStep();

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	carcosaRoll() {
	    let localctx = new CarcosaRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, R2Parser.RULE_carcosaRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 229;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	            this.state = 228;
	            localctx.t = this.term();
	        }

	        this.state = 231;
	        _la = this._input.LA(1);
	        if(!(((((_la - 46)) & ~0x1f) == 0 && ((1 << (_la - 46)) & ((1 << (R2Parser.T__45 - 46)) | (1 << (R2Parser.T__46 - 46)) | (1 << (R2Parser.T__47 - 46)))) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	wegD6Roll() {
	    let localctx = new WegD6RollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, R2Parser.RULE_wegD6Roll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 233;
	        localctx.t = this.term();
	        this.state = 234;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__48 || _la===R2Parser.T__49)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 236;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,30,this._ctx);
	        if(la_===1) {
	            this.state = 235;
	            this.hitsStep();

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	savageWorldsRoll() {
	    let localctx = new SavageWorldsRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 26, R2Parser.RULE_savageWorldsRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 239;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	            this.state = 238;
	            localctx.t1 = this.term();
	        }

	        this.state = 241;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__28 || _la===R2Parser.T__29)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 242;
	        localctx.t2 = this.term();
	        this.state = 245;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,32,this._ctx);
	        if(la_===1) {
	            this.state = 243;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__48 || _la===R2Parser.T__49)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 244;
	            localctx.t3 = this.term();

	        }
	        this.state = 248;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,33,this._ctx);
	        if(la_===1) {
	            this.state = 247;
	            this.targetNumberAndRaiseStep();

	        }
	        this.state = 251;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,34,this._ctx);
	        if(la_===1) {
	            this.state = 250;
	            this.hitsStep();

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	savageWorldsExtrasRoll() {
	    let localctx = new SavageWorldsExtrasRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 28, R2Parser.RULE_savageWorldsExtrasRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 253;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__7 || _la===R2Parser.T__8)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 254;
	        localctx.t1 = this.term();
	        this.state = 256;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,35,this._ctx);
	        if(la_===1) {
	            this.state = 255;
	            this.targetNumberAndRaiseStep();

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	swordWorldPowerRoll() {
	    let localctx = new SwordWorldPowerRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 30, R2Parser.RULE_swordWorldPowerRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 258;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__50 || _la===R2Parser.T__51)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 259;
	        localctx.tp = this.term();
	        this.state = 263;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,36,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                this.state = 260;
	                this.swordWorldPowerRollModifier(); 
	            }
	            this.state = 265;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,36,this._ctx);
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	swordWorldPowerRollModifier() {
	    let localctx = new SwordWorldPowerRollModifierContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 32, R2Parser.RULE_swordWorldPowerRollModifier);
	    var _la = 0; // Token type
	    try {
	        this.state = 283;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case R2Parser.T__52:
	        case R2Parser.T__53:
	            localctx = new SwordWorldCriticalModifierContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 266;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__52 || _la===R2Parser.T__53)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 267;
	            localctx.tc = this.term();
	            break;
	        case R2Parser.T__30:
	        case R2Parser.T__31:
	            localctx = new SwordWorldAutoFailModifierContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 268;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__30 || _la===R2Parser.T__31)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 269;
	            localctx.tf = this.term();
	            break;
	        case R2Parser.T__40:
	        case R2Parser.T__41:
	            localctx = new SwordWorldHumanSwordGraceModifierContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 270;
	            localctx.dop = this._input.LT(1);
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__40 || _la===R2Parser.T__41)) {
	                localctx.dop = this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            break;
	        case R2Parser.T__5:
	            localctx = new SwordWorldRollModifierContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 271;
	            this.match(R2Parser.T__5);
	            this.state = 276;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===R2Parser.T__19 || _la===R2Parser.T__20 || ((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	                this.state = 273;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	                if(((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	                    this.state = 272;
	                    localctx.td = this.term();
	                }

	                this.state = 275;
	                localctx.dop = this._input.LT(1);
	                _la = this._input.LA(1);
	                if(!(_la===R2Parser.T__19 || _la===R2Parser.T__20)) {
	                    localctx.dop = this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	            }

	            this.state = 280;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===R2Parser.T__17 || _la===R2Parser.T__18) {
	                this.state = 278;
	                localctx.mop = this._input.LT(1);
	                _la = this._input.LA(1);
	                if(!(_la===R2Parser.T__17 || _la===R2Parser.T__18)) {
	                    localctx.mop = this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 279;
	                localctx.tm = this.term();
	            }

	            this.state = 282;
	            this.match(R2Parser.T__6);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	anarchyRoll() {
	    let localctx = new AnarchyRollContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 34, R2Parser.RULE_anarchyRoll);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 285;
	        localctx.riskDice = this.anRiskDice();
	        this.state = 287;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(((((_la - 58)) & ~0x1f) == 0 && ((1 << (_la - 58)) & ((1 << (R2Parser.T__57 - 58)) | (1 << (R2Parser.INT - 58)) | (1 << (R2Parser.VAR - 58)))) !== 0)) {
	            this.state = 286;
	            localctx.normalDice = this.anNormalDice();
	        }

	        this.state = 290;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===R2Parser.T__17 || _la===R2Parser.T__18 || _la===R2Parser.T__54) {
	            this.state = 289;
	            localctx.riskReduction = this.anRiskReduction();
	        }

	        this.state = 293;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===R2Parser.T__19 || _la===R2Parser.T__55 || _la===R2Parser.T__56) {
	            this.state = 292;
	            localctx.difficulty = this.anDifficulty();
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	anMultiplier() {
	    let localctx = new AnMultiplierContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 36, R2Parser.RULE_anMultiplier);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 295;
	        this.term();
	        this.state = 296;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__3 || _la===R2Parser.T__4)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	anRiskDice() {
	    let localctx = new AnRiskDiceContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 38, R2Parser.RULE_anRiskDice);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 298;
	        this.term();
	        this.state = 299;
	        this.match(R2Parser.T__36);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	anNormalDice() {
	    let localctx = new AnNormalDiceContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 40, R2Parser.RULE_anNormalDice);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 301;
	        this.term();
	        this.state = 302;
	        this.match(R2Parser.T__19);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	anRiskReduction() {
	    let localctx = new AnRiskReductionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 42, R2Parser.RULE_anRiskReduction);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 305;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===R2Parser.T__17 || _la===R2Parser.T__18) {
	            this.state = 304;
	            _la = this._input.LA(1);
	            if(!(_la===R2Parser.T__17 || _la===R2Parser.T__18)) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	        }

	        this.state = 307;
	        this.match(R2Parser.T__54);
	        this.state = 308;
	        this.term();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	anDifficulty() {
	    let localctx = new AnDifficultyContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 44, R2Parser.RULE_anDifficulty);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 310;
	        _la = this._input.LA(1);
	        if(!(_la===R2Parser.T__19 || _la===R2Parser.T__55 || _la===R2Parser.T__56)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	term() {
	    let localctx = new TermContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 46, R2Parser.RULE_term);
	    var _la = 0; // Token type
	    try {
	        this.state = 321;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case R2Parser.INT:
	            localctx = new IntTermContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 312;
	            localctx.i = this.match(R2Parser.INT);
	            break;
	        case R2Parser.VAR:
	            localctx = new VarTermContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 313;
	            localctx.v = this.match(R2Parser.VAR);
	            break;
	        case R2Parser.T__57:
	            localctx = new ExprTermContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 314;
	            this.match(R2Parser.T__57);
	            this.state = 316;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===R2Parser.STRING) {
	                this.state = 315;
	                localctx.comment = this.match(R2Parser.STRING);
	            }

	            this.state = 318;
	            localctx.e = this.expression(0);
	            this.state = 319;
	            this.match(R2Parser.T__58);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

R2Parser.EOF = antlr4.Token.EOF;
R2Parser.T__0 = 1;
R2Parser.T__1 = 2;
R2Parser.T__2 = 3;
R2Parser.T__3 = 4;
R2Parser.T__4 = 5;
R2Parser.T__5 = 6;
R2Parser.T__6 = 7;
R2Parser.T__7 = 8;
R2Parser.T__8 = 9;
R2Parser.T__9 = 10;
R2Parser.T__10 = 11;
R2Parser.T__11 = 12;
R2Parser.T__12 = 13;
R2Parser.T__13 = 14;
R2Parser.T__14 = 15;
R2Parser.T__15 = 16;
R2Parser.T__16 = 17;
R2Parser.T__17 = 18;
R2Parser.T__18 = 19;
R2Parser.T__19 = 20;
R2Parser.T__20 = 21;
R2Parser.T__21 = 22;
R2Parser.T__22 = 23;
R2Parser.T__23 = 24;
R2Parser.T__24 = 25;
R2Parser.T__25 = 26;
R2Parser.T__26 = 27;
R2Parser.T__27 = 28;
R2Parser.T__28 = 29;
R2Parser.T__29 = 30;
R2Parser.T__30 = 31;
R2Parser.T__31 = 32;
R2Parser.T__32 = 33;
R2Parser.T__33 = 34;
R2Parser.T__34 = 35;
R2Parser.T__35 = 36;
R2Parser.T__36 = 37;
R2Parser.T__37 = 38;
R2Parser.T__38 = 39;
R2Parser.T__39 = 40;
R2Parser.T__40 = 41;
R2Parser.T__41 = 42;
R2Parser.T__42 = 43;
R2Parser.T__43 = 44;
R2Parser.T__44 = 45;
R2Parser.T__45 = 46;
R2Parser.T__46 = 47;
R2Parser.T__47 = 48;
R2Parser.T__48 = 49;
R2Parser.T__49 = 50;
R2Parser.T__50 = 51;
R2Parser.T__51 = 52;
R2Parser.T__52 = 53;
R2Parser.T__53 = 54;
R2Parser.T__54 = 55;
R2Parser.T__55 = 56;
R2Parser.T__56 = 57;
R2Parser.T__57 = 58;
R2Parser.T__58 = 59;
R2Parser.INT = 60;
R2Parser.STRING = 61;
R2Parser.WS = 62;
R2Parser.FLAG = 63;
R2Parser.VAR = 64;

R2Parser.RULE_commandElement = 0;
R2Parser.RULE_statement = 1;
R2Parser.RULE_batchElement = 2;
R2Parser.RULE_expression = 3;
R2Parser.RULE_genericRoll = 4;
R2Parser.RULE_dieFacetsTerm = 5;
R2Parser.RULE_genericRollSuffix = 6;
R2Parser.RULE_targetNumberAndRaiseStep = 7;
R2Parser.RULE_hitsStep = 8;
R2Parser.RULE_additiveModifier = 9;
R2Parser.RULE_fudgeRoll = 10;
R2Parser.RULE_carcosaRoll = 11;
R2Parser.RULE_wegD6Roll = 12;
R2Parser.RULE_savageWorldsRoll = 13;
R2Parser.RULE_savageWorldsExtrasRoll = 14;
R2Parser.RULE_swordWorldPowerRoll = 15;
R2Parser.RULE_swordWorldPowerRollModifier = 16;
R2Parser.RULE_anarchyRoll = 17;
R2Parser.RULE_anMultiplier = 18;
R2Parser.RULE_anRiskDice = 19;
R2Parser.RULE_anNormalDice = 20;
R2Parser.RULE_anRiskReduction = 21;
R2Parser.RULE_anDifficulty = 22;
R2Parser.RULE_term = 23;

class CommandElementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_commandElement;
    }

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	EOF() {
	    return this.getToken(R2Parser.EOF, 0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterCommandElement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitCommandElement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitCommandElement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_statement;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class AnarchyRollTimesStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.n = null; // TermContext;
        this.e = null; // AnarchyRollContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	anarchyRoll() {
	    return this.getTypedRuleContext(AnarchyRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnarchyRollTimesStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnarchyRollTimesStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnarchyRollTimesStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.AnarchyRollTimesStmtContext = AnarchyRollTimesStmtContext;

class RollTimesStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.n = null; // TermContext;
        this.e = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterRollTimesStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitRollTimesStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitRollTimesStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.RollTimesStmtContext = RollTimesStmtContext;

class RollBatchTimesStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.n = null; // TermContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	batchElement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(BatchElementContext);
	    } else {
	        return this.getTypedRuleContext(BatchElementContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterRollBatchTimesStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitRollBatchTimesStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitRollBatchTimesStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.RollBatchTimesStmtContext = RollBatchTimesStmtContext;

class IronSwornRollStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	additiveModifier() {
	    return this.getTypedRuleContext(AdditiveModifierContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterIronSwornRollStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitIronSwornRollStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitIronSwornRollStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.IronSwornRollStmtContext = IronSwornRollStmtContext;

class AnarchyRollStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.e = null; // AnarchyRollContext;
        super.copyFrom(ctx);
    }

	anarchyRoll() {
	    return this.getTypedRuleContext(AnarchyRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnarchyRollStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnarchyRollStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnarchyRollStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.AnarchyRollStmtContext = AnarchyRollStmtContext;

class FlagStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.flag = null; // Token;
        super.copyFrom(ctx);
    }

	FLAG() {
	    return this.getToken(R2Parser.FLAG, 0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterFlagStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitFlagStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitFlagStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.FlagStmtContext = FlagStmtContext;

class RollOnceStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.e = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterRollOnceStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitRollOnceStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitRollOnceStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.RollOnceStmtContext = RollOnceStmtContext;

class RollSavageWorldsExtraStmtContext extends StatementContext {

    constructor(parser, ctx) {
        super(parser);
        this.n = null; // TermContext;
        this.t1 = null; // TermContext;
        super.copyFrom(ctx);
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	targetNumberAndRaiseStep() {
	    return this.getTypedRuleContext(TargetNumberAndRaiseStepContext,0);
	};

	additiveModifier() {
	    return this.getTypedRuleContext(AdditiveModifierContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterRollSavageWorldsExtraStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitRollSavageWorldsExtraStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitRollSavageWorldsExtraStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.RollSavageWorldsExtraStmtContext = RollSavageWorldsExtraStmtContext;

class BatchElementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_batchElement;
        this.comment = null; // Token
        this.e = null; // ExpressionContext
    }

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	STRING() {
	    return this.getToken(R2Parser.STRING, 0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterBatchElement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitBatchElement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitBatchElement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExpressionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_expression;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class TermExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.t = null; // TermContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterTermExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitTermExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitTermExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.TermExprContext = TermExprContext;

class SavageWorldsRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	savageWorldsRoll() {
	    return this.getTypedRuleContext(SavageWorldsRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSavageWorldsRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSavageWorldsRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSavageWorldsRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SavageWorldsRollExprContext = SavageWorldsRollExprContext;

class SwordWorldPowerRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	swordWorldPowerRoll() {
	    return this.getTypedRuleContext(SwordWorldPowerRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSwordWorldPowerRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSwordWorldPowerRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSwordWorldPowerRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SwordWorldPowerRollExprContext = SwordWorldPowerRollExprContext;

class InfixExpr2Context extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.e1 = null; // ExpressionContext;
        this.op = null; // Token;
        this.e2 = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	expression = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpressionContext);
	    } else {
	        return this.getTypedRuleContext(ExpressionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterInfixExpr2(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitInfixExpr2(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitInfixExpr2(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.InfixExpr2Context = InfixExpr2Context;

class InfixExpr1Context extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.e1 = null; // ExpressionContext;
        this.op = null; // Token;
        this.e2 = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	expression = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpressionContext);
	    } else {
	        return this.getTypedRuleContext(ExpressionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterInfixExpr1(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitInfixExpr1(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitInfixExpr1(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.InfixExpr1Context = InfixExpr1Context;

class TargetNumberAndRaiseStepExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.e1 = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	targetNumberAndRaiseStep() {
	    return this.getTypedRuleContext(TargetNumberAndRaiseStepContext,0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterTargetNumberAndRaiseStepExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitTargetNumberAndRaiseStepExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitTargetNumberAndRaiseStepExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.TargetNumberAndRaiseStepExprContext = TargetNumberAndRaiseStepExprContext;

class CarcosaRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	carcosaRoll() {
	    return this.getTypedRuleContext(CarcosaRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterCarcosaRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitCarcosaRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitCarcosaRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.CarcosaRollExprContext = CarcosaRollExprContext;

class SavageWorldsExtrasRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	savageWorldsExtrasRoll() {
	    return this.getTypedRuleContext(SavageWorldsExtrasRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSavageWorldsExtrasRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSavageWorldsExtrasRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSavageWorldsExtrasRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SavageWorldsExtrasRollExprContext = SavageWorldsExtrasRollExprContext;

class AssignExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.v = null; // Token;
        this.e1 = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	VAR() {
	    return this.getToken(R2Parser.VAR, 0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAssignExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAssignExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAssignExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.AssignExprContext = AssignExprContext;

class PrefixExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null; // Token;
        this.e1 = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterPrefixExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitPrefixExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitPrefixExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.PrefixExprContext = PrefixExprContext;

class BoundedExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.e1 = null; // ExpressionContext;
        this.e2 = null; // ExpressionContext;
        this.e3 = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	expression = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpressionContext);
	    } else {
	        return this.getTypedRuleContext(ExpressionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterBoundedExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitBoundedExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitBoundedExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.BoundedExprContext = BoundedExprContext;

class GygaxRangeRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        this.g0 = null; // Token;
        this.g1 = null; // Token;
        super.copyFrom(ctx);
    }

	INT = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(R2Parser.INT);
	    } else {
	        return this.getToken(R2Parser.INT, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterGygaxRangeRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitGygaxRangeRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitGygaxRangeRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.GygaxRangeRollExprContext = GygaxRangeRollExprContext;

class GenericRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	genericRoll() {
	    return this.getTypedRuleContext(GenericRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterGenericRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitGenericRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitGenericRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.GenericRollExprContext = GenericRollExprContext;

class WegD6RollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	wegD6Roll() {
	    return this.getTypedRuleContext(WegD6RollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterWegD6RollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitWegD6RollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitWegD6RollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.WegD6RollExprContext = WegD6RollExprContext;

class FudgeRollExprContext extends ExpressionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	fudgeRoll() {
	    return this.getTypedRuleContext(FudgeRollContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterFudgeRollExpr(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitFudgeRollExpr(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitFudgeRollExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.FudgeRollExprContext = FudgeRollExprContext;

class GenericRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_genericRoll;
        this.t1 = null; // TermContext
        this.t2 = null; // DieFacetsTermContext
        this.excl = null; // Token
        this.et = null; // TermContext
    }

	dieFacetsTerm() {
	    return this.getTypedRuleContext(DieFacetsTermContext,0);
	};

	genericRollSuffix() {
	    return this.getTypedRuleContext(GenericRollSuffixContext,0);
	};

	hitsStep() {
	    return this.getTypedRuleContext(HitsStepContext,0);
	};

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterGenericRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitGenericRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitGenericRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class DieFacetsTermContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_dieFacetsTerm;
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterDieFacetsTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitDieFacetsTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitDieFacetsTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class GenericRollSuffixContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_genericRollSuffix;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class TargetNumberAndRaiseStepSuffixContext extends GenericRollSuffixContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	targetNumberAndRaiseStep() {
	    return this.getTypedRuleContext(TargetNumberAndRaiseStepContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterTargetNumberAndRaiseStepSuffix(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitTargetNumberAndRaiseStepSuffix(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitTargetNumberAndRaiseStepSuffix(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.TargetNumberAndRaiseStepSuffixContext = TargetNumberAndRaiseStepSuffixContext;

class RollAndKeepSuffixContext extends GenericRollSuffixContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null; // Token;
        this.n = null; // TermContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterRollAndKeepSuffix(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitRollAndKeepSuffix(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitRollAndKeepSuffix(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.RollAndKeepSuffixContext = RollAndKeepSuffixContext;

class SuccessOrFailSuffix1Context extends GenericRollSuffixContext {

    constructor(parser, ctx) {
        super(parser);
        this.sop = null; // Token;
        this.sn = null; // TermContext;
        this.fop = null; // Token;
        this.fn = null; // TermContext;
        super.copyFrom(ctx);
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSuccessOrFailSuffix1(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSuccessOrFailSuffix1(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSuccessOrFailSuffix1(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SuccessOrFailSuffix1Context = SuccessOrFailSuffix1Context;

class SuccessOrFailSuffix2Context extends GenericRollSuffixContext {

    constructor(parser, ctx) {
        super(parser);
        this.fop = null; // Token;
        this.fn = null; // TermContext;
        this.sop = null; // Token;
        this.sn = null; // TermContext;
        super.copyFrom(ctx);
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSuccessOrFailSuffix2(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSuccessOrFailSuffix2(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSuccessOrFailSuffix2(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SuccessOrFailSuffix2Context = SuccessOrFailSuffix2Context;

class TargetNumberAndRaiseStepContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_targetNumberAndRaiseStep;
        this.tnr = null; // TermContext
        this.tt = null; // TermContext
        this.tr = null; // TermContext
        this.tgtn = null; // TermContext
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterTargetNumberAndRaiseStep(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitTargetNumberAndRaiseStep(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitTargetNumberAndRaiseStep(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class HitsStepContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_hitsStep;
        this.hn = null; // TermContext
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterHitsStep(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitHitsStep(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitHitsStep(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AdditiveModifierContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_additiveModifier;
        this.op = null; // Token
        this.em = null; // ExpressionContext
    }

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAdditiveModifier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAdditiveModifier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAdditiveModifier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FudgeRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_fudgeRoll;
        this.t = null; // TermContext
    }

	hitsStep() {
	    return this.getTypedRuleContext(HitsStepContext,0);
	};

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterFudgeRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitFudgeRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitFudgeRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CarcosaRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_carcosaRoll;
        this.t = null; // TermContext
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterCarcosaRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitCarcosaRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitCarcosaRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class WegD6RollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_wegD6Roll;
        this.t = null; // TermContext
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	hitsStep() {
	    return this.getTypedRuleContext(HitsStepContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterWegD6Roll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitWegD6Roll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitWegD6Roll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SavageWorldsRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_savageWorldsRoll;
        this.t1 = null; // TermContext
        this.t2 = null; // TermContext
        this.t3 = null; // TermContext
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	targetNumberAndRaiseStep() {
	    return this.getTypedRuleContext(TargetNumberAndRaiseStepContext,0);
	};

	hitsStep() {
	    return this.getTypedRuleContext(HitsStepContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSavageWorldsRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSavageWorldsRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSavageWorldsRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SavageWorldsExtrasRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_savageWorldsExtrasRoll;
        this.t1 = null; // TermContext
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	targetNumberAndRaiseStep() {
	    return this.getTypedRuleContext(TargetNumberAndRaiseStepContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSavageWorldsExtrasRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSavageWorldsExtrasRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSavageWorldsExtrasRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SwordWorldPowerRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_swordWorldPowerRoll;
        this.tp = null; // TermContext
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	swordWorldPowerRollModifier = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(SwordWorldPowerRollModifierContext);
	    } else {
	        return this.getTypedRuleContext(SwordWorldPowerRollModifierContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSwordWorldPowerRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSwordWorldPowerRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSwordWorldPowerRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SwordWorldPowerRollModifierContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_swordWorldPowerRollModifier;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class SwordWorldHumanSwordGraceModifierContext extends SwordWorldPowerRollModifierContext {

    constructor(parser, ctx) {
        super(parser);
        this.dop = null; // Token;
        super.copyFrom(ctx);
    }


	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSwordWorldHumanSwordGraceModifier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSwordWorldHumanSwordGraceModifier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSwordWorldHumanSwordGraceModifier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SwordWorldHumanSwordGraceModifierContext = SwordWorldHumanSwordGraceModifierContext;

class SwordWorldCriticalModifierContext extends SwordWorldPowerRollModifierContext {

    constructor(parser, ctx) {
        super(parser);
        this.tc = null; // TermContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSwordWorldCriticalModifier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSwordWorldCriticalModifier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSwordWorldCriticalModifier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SwordWorldCriticalModifierContext = SwordWorldCriticalModifierContext;

class SwordWorldAutoFailModifierContext extends SwordWorldPowerRollModifierContext {

    constructor(parser, ctx) {
        super(parser);
        this.tf = null; // TermContext;
        super.copyFrom(ctx);
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSwordWorldAutoFailModifier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSwordWorldAutoFailModifier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSwordWorldAutoFailModifier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SwordWorldAutoFailModifierContext = SwordWorldAutoFailModifierContext;

class SwordWorldRollModifierContext extends SwordWorldPowerRollModifierContext {

    constructor(parser, ctx) {
        super(parser);
        this.td = null; // TermContext;
        this.dop = null; // Token;
        this.mop = null; // Token;
        this.tm = null; // TermContext;
        super.copyFrom(ctx);
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterSwordWorldRollModifier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitSwordWorldRollModifier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitSwordWorldRollModifier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.SwordWorldRollModifierContext = SwordWorldRollModifierContext;

class AnarchyRollContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_anarchyRoll;
        this.riskDice = null; // AnRiskDiceContext
        this.normalDice = null; // AnNormalDiceContext
        this.riskReduction = null; // AnRiskReductionContext
        this.difficulty = null; // AnDifficultyContext
    }

	anRiskDice() {
	    return this.getTypedRuleContext(AnRiskDiceContext,0);
	};

	anNormalDice() {
	    return this.getTypedRuleContext(AnNormalDiceContext,0);
	};

	anRiskReduction() {
	    return this.getTypedRuleContext(AnRiskReductionContext,0);
	};

	anDifficulty() {
	    return this.getTypedRuleContext(AnDifficultyContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnarchyRoll(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnarchyRoll(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnarchyRoll(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AnMultiplierContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_anMultiplier;
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnMultiplier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnMultiplier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnMultiplier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AnRiskDiceContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_anRiskDice;
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnRiskDice(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnRiskDice(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnRiskDice(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AnNormalDiceContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_anNormalDice;
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnNormalDice(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnNormalDice(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnNormalDice(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AnRiskReductionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_anRiskReduction;
    }

	term() {
	    return this.getTypedRuleContext(TermContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnRiskReduction(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnRiskReduction(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnRiskReduction(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AnDifficultyContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_anDifficulty;
    }


	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterAnDifficulty(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitAnDifficulty(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitAnDifficulty(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TermContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = R2Parser.RULE_term;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class ExprTermContext extends TermContext {

    constructor(parser, ctx) {
        super(parser);
        this.comment = null; // Token;
        this.e = null; // ExpressionContext;
        super.copyFrom(ctx);
    }

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	STRING() {
	    return this.getToken(R2Parser.STRING, 0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterExprTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitExprTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitExprTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.ExprTermContext = ExprTermContext;

class IntTermContext extends TermContext {

    constructor(parser, ctx) {
        super(parser);
        this.i = null; // Token;
        super.copyFrom(ctx);
    }

	INT() {
	    return this.getToken(R2Parser.INT, 0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterIntTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitIntTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitIntTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.IntTermContext = IntTermContext;

class VarTermContext extends TermContext {

    constructor(parser, ctx) {
        super(parser);
        this.v = null; // Token;
        super.copyFrom(ctx);
    }

	VAR() {
	    return this.getToken(R2Parser.VAR, 0);
	};

	enterRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.enterVarTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof R2Listener ) {
	        listener.exitVarTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof R2Visitor ) {
	        return visitor.visitVarTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

R2Parser.VarTermContext = VarTermContext;


R2Parser.CommandElementContext = CommandElementContext; 
R2Parser.StatementContext = StatementContext; 
R2Parser.BatchElementContext = BatchElementContext; 
R2Parser.ExpressionContext = ExpressionContext; 
R2Parser.GenericRollContext = GenericRollContext; 
R2Parser.DieFacetsTermContext = DieFacetsTermContext; 
R2Parser.GenericRollSuffixContext = GenericRollSuffixContext; 
R2Parser.TargetNumberAndRaiseStepContext = TargetNumberAndRaiseStepContext; 
R2Parser.HitsStepContext = HitsStepContext; 
R2Parser.AdditiveModifierContext = AdditiveModifierContext; 
R2Parser.FudgeRollContext = FudgeRollContext; 
R2Parser.CarcosaRollContext = CarcosaRollContext; 
R2Parser.WegD6RollContext = WegD6RollContext; 
R2Parser.SavageWorldsRollContext = SavageWorldsRollContext; 
R2Parser.SavageWorldsExtrasRollContext = SavageWorldsExtrasRollContext; 
R2Parser.SwordWorldPowerRollContext = SwordWorldPowerRollContext; 
R2Parser.SwordWorldPowerRollModifierContext = SwordWorldPowerRollModifierContext; 
R2Parser.AnarchyRollContext = AnarchyRollContext; 
R2Parser.AnMultiplierContext = AnMultiplierContext; 
R2Parser.AnRiskDiceContext = AnRiskDiceContext; 
R2Parser.AnNormalDiceContext = AnNormalDiceContext; 
R2Parser.AnRiskReductionContext = AnRiskReductionContext; 
R2Parser.AnDifficultyContext = AnDifficultyContext; 
R2Parser.TermContext = TermContext; 
